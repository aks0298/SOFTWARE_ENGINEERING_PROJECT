const axios = require('axios');

/**
 * Scrapes Codeforces user profile data using the API
 * @param {string} username - Codeforces username
 * @returns {Promise<Object>} User profile data as JSON
 */
async function scrapeCodeforcesProfile(username) {
  try {
    console.log(`Fetching Codeforces profile for: ${username}`);

    // Codeforces has an official API
    const response = await axios.get(`https://codeforces.com/api/user.info`, {
      params: { handles: username },
      timeout: 10000
    });

    if (response.data.status !== 'OK') {
      throw new Error('Failed to fetch user data from Codeforces API');
    }

    const userData = response.data.result[0];

    // Fetch user rating history to get max rating
    let maxRating = userData.maxRating || userData.rating || '';
    
    try {
      const ratingResponse = await axios.get(`https://codeforces.com/api/user.rating`, {
        params: { handle: username },
        timeout: 10000
      });

      if (ratingResponse.data.status === 'OK' && ratingResponse.data.result.length > 0) {
        const ratings = ratingResponse.data.result.map(contest => contest.newRating);
        maxRating = Math.max(...ratings).toString();
      }
    } catch (error) {
      console.warn('Could not fetch rating history, using max rating from profile');
    }

    const profileData = {
      username: userData.handle || username,
      rating: userData.rating ? userData.rating.toString() : '',
      maxRating: maxRating.toString(),
      globalRank: userData.rank || '', // This is the rank title (e.g., "grandmaster")
      maxGlobalRank: userData.maxRank || '', // This is the max rank title
    };

    console.log('✅ Successfully fetched Codeforces profile:', profileData);
    return profileData;

  } catch (error) {
    if (error.response) {
      console.error(`Error: Server responded with status ${error.response.status}`);
      if (error.response.status === 400 || error.response.data?.comment?.includes('not found')) {
        console.error(`User '${username}' not found on Codeforces.`);
      }
    } else if (error.request) {
      console.error('Error: No response from server. Check your internet connection.');
    } else {
      console.error('Error:', error.message);
    }
    
    throw error;
  }
}

/**
 * Fetches Codeforces user submission history for heatmap
 * @param {string} username - Codeforces username
 * @returns {Promise<Object>} Submission calendar data
 */
async function getCodeforcesSubmissions(username) {
  try {
    console.log(`Fetching Codeforces submissions for: ${username}`);

    const response = await axios.get(`https://codeforces.com/api/user.status`, {
      params: { handle: username, from: 1, count: 10000 },
      timeout: 15000
    });

    if (response.data.status !== 'OK') {
      throw new Error('Failed to fetch submissions from Codeforces API');
    }

    const submissions = response.data.result;
    
    // Filter only accepted solutions and group by date
    const submissionCalendar = {};
    
    submissions.forEach(submission => {
      if (submission.verdict === 'OK') {
        const date = new Date(submission.creationTimeSeconds * 1000);
        const dateStr = date.toISOString().split('T')[0]; // YYYY-MM-DD format
        
        if (submissionCalendar[dateStr]) {
          submissionCalendar[dateStr]++;
        } else {
          submissionCalendar[dateStr] = 1;
        }
      }
    });

    return {
      submissionCalendar,
      totalSubmissions: submissions.length,
      acceptedSubmissions: Object.values(submissionCalendar).reduce((a, b) => a + b, 0)
    };

  } catch (error) {
    console.error('Error fetching Codeforces submissions:', error.message);
    throw error;
  }
}

module.exports = { scrapeCodeforcesProfile, getCodeforcesSubmissions };
