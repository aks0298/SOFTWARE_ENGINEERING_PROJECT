const Groq = require('groq-sdk');

// Initialize Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

/**
 * Analyzes completed questions and provides study recommendations
 * POST /api/study/analyze
 */
const analyzeStudyProgress = async (req, res) => {
  try {
    const { completedQuestions } = req.body;

    // Validation
    if (!completedQuestions || !Array.isArray(completedQuestions)) {
      return res.status(400).json({
        success: false,
        error: 'completedQuestions array is required'
      });
    }

    if (completedQuestions.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'completedQuestions array cannot be empty'
      });
    }

    // Validate question structure
    const isValidStructure = completedQuestions.every(q => 
      q.title && 
      q.difficulty && 
      q.topic
    );

    if (!isValidStructure) {
      return res.status(400).json({
        success: false,
        error: 'Each question must have title, difficulty, and topic fields'
      });
    }

    // Prepare data summary for LLM
    const dataSummary = prepareDataSummary(completedQuestions);

    // Create the LLM prompt
    const systemPrompt = `You are an expert programming coach and learning path advisor. Your role is to analyze a student's coding practice history and provide actionable study recommendations.

CRITICAL: You MUST respond with ONLY valid JSON. Do not include any text before or after the JSON. No markdown, no explanations, just pure JSON.

Analyze the provided data and return a JSON object with this EXACT structure:
{
  "analysis_summary": {
    "strengths": ["array of strong topics with brief reasoning"],
    "weaknesses": ["array of weak topics with brief reasoning"],
    "missing_topics": ["array of important topics not yet covered"]
  },
  "next_study_plan": [
    {
      "topic": "specific topic name",
      "priority": 1-10 (10 being highest),
      "reason": "why this should be studied next",
      "recommended_actions": ["specific actionable steps"],
      "suggested_questions": [
        {
          "title": "question name",
          "source": "LeetCode/Codeforces/CodeChef/etc",
          "link": "actual URL or 'Search on platform'"
        }
      ]
    }
  ]
}

Guidelines:
- Be specific and actionable
- Prioritize weak areas and missing foundational topics
- Suggest 3-5 next study items
- Each suggested question should be relevant and progressively challenging
- Include at least 2-3 questions per topic
- Base recommendations on difficulty progression and accuracy patterns`;

    const userPrompt = `Analyze this coding practice history and provide study recommendations:

${dataSummary}

Remember: Return ONLY valid JSON matching the specified structure. No additional text.`;

    // Call Groq API
    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 2500,
      response_format: { type: "json_object" }
    });

    // Extract and parse response
    const rawResponse = completion.choices[0].message.content;
    
    let analysisResult;
    try {
      analysisResult = JSON.parse(rawResponse);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      console.error('Raw Response:', rawResponse);
      
      return res.status(500).json({
        success: false,
        error: 'Failed to parse LLM response',
        details: 'The AI returned invalid JSON format'
      });
    }

    // Validate response structure
    if (!analysisResult.analysis_summary || !analysisResult.next_study_plan) {
      return res.status(500).json({
        success: false,
        error: 'Invalid response structure from LLM',
        details: 'Missing required fields in analysis'
      });
    }

    // Return successful response
    return res.status(200).json({
      success: true,
      data: {
        ...analysisResult,
        metadata: {
          questionsAnalyzed: completedQuestions.length,
          model: completion.model,
          timestamp: new Date().toISOString()
        }
      }
    });

  } catch (error) {
    console.error('Study Analysis Error:', error);

    // Handle specific Groq errors
    if (error.code === 'insufficient_quota' || error.status === 429) {
      return res.status(503).json({
        success: false,
        error: 'Groq API quota exceeded',
        details: 'Please check your Groq account rate limits'
      });
    }

    if (error.code === 'invalid_api_key' || error.status === 401) {
      return res.status(500).json({
        success: false,
        error: 'Invalid Groq API configuration',
        details: 'API key is not valid'
      });
    }

    // Generic error response
    return res.status(500).json({
      success: false,
      error: 'Failed to analyze study progress',
      details: error.message || 'Unknown error occurred'
    });
  }
};

/**
 * Prepares a human-readable summary of completed questions for the LLM
 */
function prepareDataSummary(questions) {
  const summary = {
    totalQuestions: questions.length,
    byDifficulty: {},
    byTopic: {},
    byStatus: {},
    avgAccuracy: 0,
    avgTime: 0
  };

  let totalAccuracy = 0;
  let totalTime = 0;
  let accuracyCount = 0;
  let timeCount = 0;

  questions.forEach(q => {
    // Count by difficulty
    summary.byDifficulty[q.difficulty] = (summary.byDifficulty[q.difficulty] || 0) + 1;
    
    // Count by topic
    summary.byTopic[q.topic] = (summary.byTopic[q.topic] || 0) + 1;
    
    // Count by status
    summary.byStatus[q.status] = (summary.byStatus[q.status] || 0) + 1;
    
    // Calculate averages
    if (typeof q.accuracy === 'number') {
      totalAccuracy += q.accuracy;
      accuracyCount++;
    }
    
    if (typeof q.timeTaken === 'number') {
      totalTime += q.timeTaken;
      timeCount++;
    }
  });

  summary.avgAccuracy = accuracyCount > 0 ? (totalAccuracy / accuracyCount).toFixed(2) : 'N/A';
  summary.avgTime = timeCount > 0 ? (totalTime / timeCount).toFixed(2) : 'N/A';

  // Format as readable text
  let formattedSummary = `
📊 PRACTICE SUMMARY
Total Questions: ${summary.totalQuestions}

📈 By Difficulty:
${Object.entries(summary.byDifficulty).map(([diff, count]) => `  - ${diff}: ${count}`).join('\n')}

🎯 By Topic:
${Object.entries(summary.byTopic).map(([topic, count]) => `  - ${topic}: ${count}`).join('\n')}

✅ By Status:
${Object.entries(summary.byStatus).map(([status, count]) => `  - ${status}: ${count}`).join('\n')}

📉 Performance Metrics:
  - Average Accuracy: ${summary.avgAccuracy}${typeof summary.avgAccuracy === 'number' ? '%' : ''}
  - Average Time: ${summary.avgTime}${typeof summary.avgTime === 'number' ? ' minutes' : ''}

📝 DETAILED QUESTIONS:
${questions.map((q, idx) => `
${idx + 1}. ${q.title}
   - Topic: ${q.topic}
   - Difficulty: ${q.difficulty}
   - Status: ${q.status}
   ${q.accuracy !== undefined ? `- Accuracy: ${q.accuracy}%` : ''}
   ${q.timeTaken !== undefined ? `- Time: ${q.timeTaken} min` : ''}
`).join('\n')}
`;

  return formattedSummary;
}

/**
 * Health check endpoint for the study analysis service
 * GET /api/study/health
 */
const healthCheck = async (req, res) => {
  try {
    const isConfigured = !!process.env.GROQ_API_KEY;
    
    return res.status(200).json({
      success: true,
      service: 'Study Analysis API',
      status: 'operational',
      groq_configured: isConfigured,
      model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Health check failed',
      details: error.message
    });
  }
};

module.exports = {
  analyzeStudyProgress,
  healthCheck
};
