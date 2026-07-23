import axios from "axios";

const cseCategories = [
  "software-dev",
  "data",
  "devops",
  "engineering",
  "qa",
  "design",
  "cybersecurity"
];

export const getJobs = async (req, res) => {
  try {
    const { tag } = req.query; // ?tag=Python
    
    // If no tag provided, return all jobs from all categories
    let allJobs = [];

    for (let category of cseCategories) {
      try {
        const response = await axios.get(`https://remotive.com/api/remote-jobs?category=${category}`, {
          timeout: 10000 // 10 second timeout
        });
        
        // Validate response structure
        if (!response.data || !Array.isArray(response.data.jobs)) {
          console.warn(`Invalid response structure for category: ${category}`);
          continue;
        }

        let filtered = response.data.jobs;
        
        // If tag is provided, filter by tag
        if (tag) {
          filtered = response.data.jobs.filter(job => {
            // Handle cases where tags might be undefined or not an array
            if (!job.tags || !Array.isArray(job.tags)) {
              return false;
            }
            return job.tags.some(t => 
              t && typeof t === 'string' && t.toLowerCase() === tag.toLowerCase()
            );
          });
        }
        
        allJobs.push(...filtered);
      } catch (categoryError) {
        console.error(`Error fetching jobs for category ${category}:`, categoryError.message);
        // Continue with other categories even if one fails
        continue;
      }
    }

    // Remove duplicates based on job id
    const uniqueJobs = allJobs.filter((job, index, self) =>
      index === self.findIndex(j => j.id === job.id)
    );

    res.json({ 
      success: true, 
      jobs: uniqueJobs,
      count: uniqueJobs.length 
    });
  } catch (error) {
    console.error("Error in getJobs controller:", error);
    res.status(500).json({ 
      success: false, 
      message: "Failed to fetch jobs",
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
