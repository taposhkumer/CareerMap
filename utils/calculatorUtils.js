

/**
 * Calculates user profile scores for CareerMap
 * @param {Object} githubData - GitHub stats
 * @param {Object} leetcodeData - LeetCode stats
 * @param {Object} cfData - Codeforces stats
 * @returns {Object} - { technicalScore, softSkillsScore, profileCompleteness, careerLevel }
 */
export const calculateScores = (githubData = {}, leetcodeData = {}, cfData = {}) => {
  // --- GitHub Score (30%) ---
  const githubRepos = githubData.repos || 0;
  const githubStars = githubData.stars || 0;
  const githubPRs = githubData.prs || 0;

  // Weighted GitHub score (repos & stars)
  const githubScore = Math.min(100, githubRepos * 5 + githubStars * 2);

  // --- LeetCode Score (35%) ---
  const leetcodeEasy = leetcodeData.easy || 0;
  const leetcodeMedium = leetcodeData.medium || 0;
  const leetcodeHard = leetcodeData.hard || 0;

  const leetcodeScore = Math.min(
    100,
    leetcodeEasy * 1 + leetcodeMedium * 2 + leetcodeHard * 4
  );

  // --- Codeforces Score (35%) ---
  const cfRating = cfData.rating || 0;
  const cfScore = Math.min(100, (cfRating / 3000) * 100);

  // --- Combined Technical Score ---
  const technicalScore = Math.round(
    githubScore * 0.3 + leetcodeScore * 0.35 + cfScore * 0.35
  );

  // --- Soft Skills Estimation ---
  // Simplified: PRs as contribution metric
  const softSkillsScore = Math.min(100, githubPRs * 2) || 50;

  // --- Profile Completeness ---
  let profileCompleteness = 0;
  if (githubRepos > 0) profileCompleteness += 33;
  if ((leetcodeData.totalSolved || 0) > 0) profileCompleteness += 33;
  if (cfRating > 0) profileCompleteness += 34; // total = 100%

  // --- Career Level ---
  let careerLevel = "Beginner";
  if (technicalScore > 70) careerLevel = "Pro";
  else if (technicalScore > 50) careerLevel = "Intermediate";

  // Return structured result
  return {
    technicalScore,
    softSkillsScore,
    profileCompleteness,
    careerLevel
  };
};
