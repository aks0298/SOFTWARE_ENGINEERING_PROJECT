const express = require('express');
const router = express.Router();
const { analyzeStudyProgress, healthCheck } = require('../controllers/studyController');

/**
 * @route   POST /api/study/analyze
 * @desc    Analyze completed questions and get AI-powered study recommendations
 * @access  Public (add authentication middleware if needed)
 * @body    { completedQuestions: Array }
 */
router.post('/analyze', analyzeStudyProgress);

/**
 * @route   GET /api/study/health
 * @desc    Check if the study analysis service is operational
 * @access  Public
 */
router.get('/health', healthCheck);

module.exports = router;
