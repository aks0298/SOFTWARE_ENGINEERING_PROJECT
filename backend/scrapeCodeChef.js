/**
 * CodeChef Profile Scraper
 * 
 * This script fetches and scrapes a CodeChef user profile page
 * and extracts key information like rating, rank, problems solved, etc.
 * 
 * Required packages: axios, cheerio
 * Install with: npm install axios cheerio
 */

const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Scrapes CodeChef user profile data
 * @param {string} username - CodeChef username
 * @returns {Promise<Object>} User profile data as JSON
 */
async function scrapeCodeChefProfile(username) {
  try {
    const url = `https://www.codechef.com/users/${username}`;
    
    console.log(`Fetching profile for: ${username}`);
    console.log(`URL: ${url}\n`);

    // Make HTTP request with headers to mimic a browser
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
      timeout: 10000 // 10 second timeout
    });

    // Load HTML into cheerio
    const $ = cheerio.load(response.data);

    // Extract user data from the page
    const profileData = {
      username: username,
      rating: '',
      globalRank: '',
      countryRank: '',
      problemsSolved: '',
      stars: ''
    };

    // Extract current rating
    // Rating is typically in a div with class 'rating-number'
    const ratingElement = $('.rating-number');
    if (ratingElement.length > 0) {
      profileData.rating = ratingElement.text().trim();
    }

    // Extract star rating (visual representation of skill level)
    // Stars are usually shown as a class or text near the username
    const starElement = $('.rating');
    if (starElement.length > 0) {
      const starText = starElement.text().trim();
      // Extract star count if present (e.g., "5★", "7 Star")
      const starMatch = starText.match(/(\d+)\s*[★⭐]|(\d+)\s*Star/i);
      if (starMatch) {
        profileData.stars = starMatch[1] || starMatch[2];
      }
    }

    // Extract global rank and country rank
    // The ranks are in .rating-ranks within li elements
    const rankElements = $('.rating-ranks li');
    rankElements.each((i, elem) => {
      const text = $(elem).text().trim();
      
      if (text.includes('Global Rank')) {
        // Extract the number before "Global Rank"
        const match = text.match(/(\d+)\s*Global Rank/i);
        if (match) {
          profileData.globalRank = match[1];
        }
      }
      
      if (text.includes('Country Rank')) {
        // Extract the number before "Country Rank"
        const match = text.match(/(\d+)\s*Country Rank/i);
        if (match) {
          profileData.countryRank = match[1];
        }
      }
    });

    // Fallback: Look for rank in links
    if (!profileData.globalRank || !profileData.countryRank) {
      $('.rating-ranks').find('a').each((i, elem) => {
        const text = $(elem).text().trim();
        const href = $(elem).attr('href') || '';
        
        // Global rank link usually contains 'global'
        if (href.includes('global') || text.toLowerCase().includes('global')) {
          const rankMatch = text.match(/(\d+)/);
          if (rankMatch) {
            profileData.globalRank = rankMatch[1];
          }
        }
        
        // Country rank link usually contains 'country'
        if (href.includes('country') || text.toLowerCase().includes('country')) {
          const rankMatch = text.match(/(\d+)/);
          if (rankMatch) {
            profileData.countryRank = rankMatch[1];
          }
        }
      });
    }

    // Alternative approach: look for rank in specific sections
    if (!profileData.globalRank || !profileData.countryRank) {
      $('.rating-header').find('.rating-number, .rank').each((i, elem) => {
        const parentText = $(elem).parent().text().toLowerCase();
        const value = $(elem).text().trim();
        
        if (parentText.includes('global') && !profileData.globalRank) {
          profileData.globalRank = value.replace(/\D/g, '');
        }
        if (parentText.includes('country') && !profileData.countryRank) {
          profileData.countryRank = value.replace(/\D/g, '');
        }
      });
    }

    // Extract problems solved
    // Look for "Total Problems Solved:" text
    $('section').each((i, section) => {
      const sectionText = $(section).text();
      if (sectionText.includes('Total Problems Solved:')) {
        const match = sectionText.match(/Total Problems Solved:\s*(\d+)/i);
        if (match) {
          profileData.problemsSolved = match[1];
        }
      }
    });

    // Alternative: Check in the sidebar or other sections
    if (!profileData.problemsSolved) {
      $('.problems-solved, .contest-participated-count').each((i, elem) => {
        const text = $(elem).text().trim();
        const parentText = $(elem).parent().text().toLowerCase();
        
        if (parentText.includes('problem') && parentText.includes('solved')) {
          const problemMatch = text.match(/(\d+)/);
          if (problemMatch) {
            profileData.problemsSolved = problemMatch[1];
          }
        }
      });
    }

    // Another alternative: Check for "fully solved" pattern
    if (!profileData.problemsSolved) {
      $('.content section').each((i, section) => {
        const sectionText = $(section).text();
        if (sectionText.toLowerCase().includes('fully solved')) {
          const match = sectionText.match(/(\d+)\s*(?:problems?\s*)?fully\s*solved/i);
          if (match) {
            profileData.problemsSolved = match[1];
          }
        }
      });
    }

    // Check if we got any data (validation)
    const hasData = Object.values(profileData).some(val => val !== '' && val !== username);
    
    if (!hasData) {
      console.warn('\nWarning: Could not extract profile data. The page structure may have changed.');
      console.warn('HTML selectors may need to be updated.\n');
    }

    return profileData;

  } catch (error) {
    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      console.error(`Error: Server responded with status ${error.response.status}`);
      if (error.response.status === 404) {
        console.error(`User '${username}' not found on CodeChef.`);
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error('Error: No response from server. Check your internet connection.');
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    
    throw error;
  }
}

module.exports = { scrapeCodeChefProfile };
