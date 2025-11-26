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

    // Modern CodeChef structure - Look for the rating widget
    // Try to find rating in the header section
    const ratingText = $('.rating-number, .rating').first().text().trim();
    if (ratingText && /^\d+$/.test(ratingText)) {
      profileData.rating = ratingText;
    }

    // Alternative: Look for rating in header-detail section
    if (!profileData.rating) {
      $('.header-detail .rating-number').each((i, elem) => {
        const text = $(elem).text().trim();
        if (/^\d+$/.test(text)) {
          profileData.rating = text;
        }
      });
    }

    // Extract star rating from the rating-star class or similar
    const starElements = $('.rating-star, .rating span[class*="star"]');
    if (starElements.length > 0) {
      // Count star elements or extract from text
      const starCount = starElements.length;
      if (starCount > 0) {
        profileData.stars = starCount.toString();
      }
    }

    // Alternative star extraction from text
    if (!profileData.stars) {
      const fullText = $('body').text();
      const starMatch = fullText.match(/(\d+)\s*[★⭐✰]|(\d+)\s*Star/i);
      if (starMatch) {
        profileData.stars = starMatch[1] || starMatch[2];
      }
    }

    // Extract global rank - look in the ranking section
    $('.rating-ranks li, .ranking-detail').each((i, elem) => {
      const text = $(elem).text().trim();
      
      if (text.includes('Global') || text.includes('global')) {
        const match = text.match(/(\d+(?:,\d+)*)/);
        if (match) {
          profileData.globalRank = match[1].replace(/,/g, '');
        }
      }
      
      if (text.includes('Country') || text.includes('country')) {
        const match = text.match(/(\d+(?:,\d+)*)/);
        if (match) {
          profileData.countryRank = match[1].replace(/,/g, '');
        }
      }
    });

    // Extract problems solved - look in the problems section
    $('.problems-solved, .problem-solved-count').each((i, elem) => {
      const text = $(elem).text().trim();
      const match = text.match(/(\d+(?:,\d+)*)/);
      if (match) {
        profileData.problemsSolved = match[1].replace(/,/g, '');
      }
    });

    // Alternative: Look for problems in sections
    if (!profileData.problemsSolved) {
      $('section, .section').each((i, section) => {
        const sectionText = $(section).text();
        if (sectionText.includes('Problems Solved') || sectionText.includes('Fully Solved')) {
          const match = sectionText.match(/(\d+(?:,\d+)*)\s*(?:Problems?|Fully)/i);
          if (match) {
            profileData.problemsSolved = match[1].replace(/,/g, '');
          }
        }
      });
    }

    // Check if we got any meaningful data
    const hasData = profileData.rating || profileData.stars || profileData.globalRank || profileData.problemsSolved;
    
    if (!hasData) {
      console.warn('\n⚠️  Warning: Could not extract much profile data from CodeChef.');
      console.warn('The page structure may have changed or the profile may be private/incomplete.\n');
    } else {
      console.log('✅ Successfully extracted CodeChef profile data');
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

const puppeteer = require("puppeteer");

async function getCodeChefSubmissions(username) {
  console.log(`Fetching heatmap for ${username} using headless browser...`);

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.goto(`https://www.codechef.com/users/${username}`, {
    waitUntil: "networkidle2"
  });

  // Wait for heatmap to be injected
  await page.waitForSelector("#js-heatmap svg rect.day", { timeout: 15000 });

  const heatmapData = await page.evaluate(() => {
    const cells = document.querySelectorAll("#js-heatmap svg rect.day");

    return Array.from(cells).map(cell => ({
      date: cell.getAttribute("data-date"),
      count: parseInt(cell.getAttribute("data-count") || 0),
      category: parseInt(cell.getAttribute("category") || 0)
    }));
  });

  await browser.close();

  return {
    totalDays: heatmapData.length,
    heatmap: heatmapData
  };
}

module.exports = { scrapeCodeChefProfile, getCodeChefSubmissions };
