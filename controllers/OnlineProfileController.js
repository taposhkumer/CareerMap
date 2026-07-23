import UserProfile from "../models/OnlineProfileModels.js";
import { calculateScores } from "../utils/calculatorUtils.js";
import axios from "axios";
import fetch from "node-fetch";

/**
 * Fetch GitHub profile stats
 * @param {string} username - GitHub usernames
 */
const fetchGitHubData = async (username) => {
  try {
    const res = await axios.get(`https://api.github.com/users/${username}`);
    const repos = res.data.public_repos || 0;
    const stars = res.data.public_repos // We may need extra API to count stars per repo
      ? res.data.public_repos * 2 // Simplified estimation
      : 0;
    const prs = 0; // Requires extra API: placeholder
    const languages = []; // Requires extra API: placeholder
    return { repos, stars, prs, languages };
  } catch (err) {
    console.error("GitHub fetch error:", err.message);
    return {};
  }
};

/**
 * Fetch LeetCode stats
 * Note: LeetCode has no official public API. We'll use a public GraphQL endpoint.
 * @param {string} username 
 */
const fetchLeetCodeData = async (username) => {
  try {
    const query = {
      query: `query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          submitStats {
            acSubmissionNum {
              difficulty count submissions
            }
          }
        }
      }`,
      variables: { username },
    };

    const res = await axios.post("https://leetcode.com/graphql", query);
    const ac = res.data.data.matchedUser.submitStats.acSubmissionNum;

    const easy = ac.find((d) => d.difficulty === "Easy")?.count || 0;
    const medium = ac.find((d) => d.difficulty === "Medium")?.count || 0;
    const hard = ac.find((d) => d.difficulty === "Hard")?.count || 0;
    const totalSolved = easy + medium + hard;

    return { easy, medium, hard, totalSolved };
  } catch (err) {
    console.error("LeetCode fetch error:", err.message);
    return {};
  }
};

/**
 * Fetch Codeforces stats
 * @param {string} handle 
 */
const fetchCodeforcesData = async (handle) => {
  try {
    const res = await axios.get(
      `https://codeforces.com/api/user.info?handles=${handle}`
    );

    const user = res.data.result[0];
    const rating = user.rating || 0;
    const maxRating = user.maxRating || 0;
    const rank = user.rank || "";
    const solvedProblems = 0; // Placeholder: requires extra API to get solved problems

    return { rating, maxRating, solvedProblems, rank };
  } catch (err) {
    console.error("Codeforces fetch error:", err.message);
    return {};
  }
};

/**
 * Create or update a user profile
 */
export const upsertUserProfile = async (req, res) => {
  const {githubUsername, leetcodeUsername, cfHandle } = req.body;
  const username = req.user.name;

  if (!username) {
    return res.status(400).json({ message: "Please signUp or login" });
  }

  try {
    // 1. Fetch data from platforms
    const githubData = githubUsername ? await fetchGitHubData(githubUsername) : {};
    const leetcodeData = leetcodeUsername ? await fetchLeetCodeData(leetcodeUsername) : {};
    const cfData = cfHandle ? await fetchCodeforcesData(cfHandle) : {};

    // 2. Calculate scores
    const scores = calculateScores(githubData, leetcodeData, cfData);

    // 3. Upsert in MongoDB
    const profile = await UserProfile.findOneAndUpdate(
      { username },
      {
        username,
        github: githubData,
        leetcode: leetcodeData,
        codeforces: cfData,
        technicalScore: scores.technicalScore,
        softSkillsScore: scores.softSkillsScore,
        profileCompleteness: scores.profileCompleteness,
        careerLevel: scores.careerLevel,
        updatedAt: new Date()
      },
      { new: true, upsert: true }
    );

    return res.json(profile);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to create/update profile" });
  }
};

/**
 * Get a user profile by username
 */
export const getUserProfile = async (req, res) => {
  const username=req.user?.name;
  if (!username) {
    return res.status(400).json({ message: "Please signUp or login" });
  }

   try {
    const profile = await UserProfile.findOne({ username });
    if (!profile) return res.status(404).json({ message: "Profile not found" });
    return res.json(profile);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Error fetching profile" });
  }
};



export const getAISuggestions = async (req, res) => {
  try {
    const username = req.user?.name;
    if (!username) {
    return res.status(400).json({ message: "Please signUp or login" });
    }

    if (!username) {
      return res.status(400).json({ success: false, message: "User not authorized" });
    }

    const profile = await UserProfile.findOne({ username });
    if (!profile) {
      return res.status(404).json({ success: false, message: "Profile not found" });
    }

    const prompt = `
Generate 3–4 sentences on how the user can improve their developer profile.

GitHub:
- Repos: ${profile.github.repos}
- Stars: ${profile.github.stars}
- PRs: ${profile.github.prs}

LeetCode:
- Easy: ${profile.leetcode.easy}
- Medium: ${profile.leetcode.medium}
- Hard: ${profile.leetcode.hard}
- Total Solved: ${profile.leetcode.totalSolved}

Codeforces:
- Rating: ${profile.codeforces.rating}
- Max Rating: ${profile.codeforces.maxRating}
- Rank: ${profile.codeforces.rank}

Be helpful, clear, and motivational.
`;

    // SSE response headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders?.();

    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }],
        stream: true,
        max_tokens: 500,
      }),
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text();
      console.error("Groq AI Suggestion Error:", errorText);
      return res.status(502).json({ error: "Failed to get AI suggestions from Groq" });
    }

    const body = groqResponse.body;
    if (!body || typeof body[Symbol.asyncIterator] !== "function") {
      return res.status(502).json({ error: "No stream available from Groq" });
    }

    const decoder = new TextDecoder();
    let buffer = "";

    try {
      for await (const chunk of body) {
        buffer += decoder.decode(chunk, { stream: true });
        const parts = buffer.split("\n");
        buffer = parts.pop() || "";

        for (const part of parts) {
          const line = part.trim();
          if (!line.startsWith("data:")) continue;

          const dataStr = line.replace(/^data:\s*/, "").trim();
          if (dataStr === "[DONE]") continue;

          try {
            const payload = JSON.parse(dataStr);
            const deltaContent = payload.choices?.[0]?.delta?.content || "";
            if (deltaContent) {
              res.write(`data: ${JSON.stringify({ response: deltaContent })}\n\n`);
            }
          } catch (err) {
            console.error("Error parsing Groq stream:", err);
          }
        }
      }

      if (buffer.trim()) {
        const line = buffer.trim();
        if (line.startsWith("data:")) {
          const dataStr = line.replace(/^data:\s*/, "").trim();
          if (dataStr !== "[DONE]") {
            try {
              const payload = JSON.parse(dataStr);
              const deltaContent = payload.choices?.[0]?.delta?.content || "";
              if (deltaContent) {
                res.write(`data: ${JSON.stringify({ response: deltaContent })}\n\n`);
              }
            } catch (err) {
              console.error("Error parsing final Groq stream chunk:", err);
            }
          }
        }
      }

      res.write("event: end\ndata: [DONE]\n\n");
      res.end();
    } catch (error) {
      console.error("Groq stream error:", error);
      if (!res.headersSent) {
        res.status(500).json({ error: "Stream error from Groq" });
      } else {
        res.end();
      }
    }


  } catch (err) {
    console.error("AI Suggestion Error:", err);
    res.status(500).json({ error: "Failed to stream AI suggestions" });
  }
};