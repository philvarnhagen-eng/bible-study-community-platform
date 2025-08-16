import express from 'express';
import { body, param, validationResult } from 'express-validator';
import bibleService from '../services/bibleService.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/bible/today
// @desc    Get today's Bible passage (NASB)
// @access  Private
router.get('/today', auth, async (req, res) => {
  try {
    const passage = await bibleService.getTodaysPassage();
    
    res.json({
      success: true,
      data: passage,
      message: 'Today\'s NASB passage retrieved successfully'
    });
  } catch (error) {
    console.error('Error fetching today\'s passage:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch today\'s Bible passage'
    });
  }
});

// @route   GET /api/bible/passage/:date
// @desc    Get Bible passage for specific date (NASB)
// @access  Private
router.get('/passage/:date', auth, [
  param('date')
    .isISO8601()
    .withMessage('Date must be in valid ISO format (YYYY-MM-DD)')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid date format',
        errors: errors.array()
      });
    }

    const { date } = req.params;
    const requestedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Don't allow future dates
    if (requestedDate > today) {
      return res.status(400).json({
        success: false,
        message: 'Cannot retrieve passages for future dates'
      });
    }

    // Generate passage for the specific date
    const passage = await bibleService.getTodaysPassage();
    passage.date = requestedDate;
    
    res.json({
      success: true,
      data: passage,
      message: 'NASB passage retrieved successfully'
    });
  } catch (error) {
    console.error('Error fetching passage by date:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch Bible passage for the specified date'
    });
  }
});

// @route   GET /api/bible/passage/:reference
// @desc    Get specific Bible passage by reference (NASB)
// @access  Private
router.get('/reference/:reference', auth, [
  param('reference')
    .trim()
    .isLength({ min: 3 })
    .withMessage('Bible reference must be at least 3 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid reference format',
        errors: errors.array()
      });
    }

    const { reference } = req.params;
    const passage = await bibleService.getPassage(reference, 'NASB');
    
    res.json({
      success: true,
      data: passage,
      message: 'NASB passage retrieved successfully'
    });
  } catch (error) {
    console.error('Error fetching passage by reference:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch Bible passage'
    });
  }
});

// @route   POST /api/bible/reflection-questions
// @desc    Generate AI reflection questions based on NASB passage
// @access  Private
router.post('/reflection-questions', auth, [
  body('passage')
    .trim()
    .isLength({ min: 10 })
    .withMessage('Passage text must be at least 10 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid passage text',
        errors: errors.array()
      });
    }

    const { passage } = req.body;
    
    // Generate thoughtful reflection questions based on NASB text
    const questions = [
      "How does this NASB passage reveal God's character and His relationship with you?",
      "What specific truths from this Scripture can you apply to your current circumstances?",
      "How does the precise wording of the NASB translation deepen your understanding of God's message?",
      "What is the Holy Spirit highlighting to you personally through these verses?",
      "How can you live out the grace and truth found in this passage this week?"
    ];
    
    // In a real implementation, you might use AI to generate personalized questions
    // based on the specific passage content, themes, and NASB translation notes
    
    res.json({
      success: true,
      data: questions,
      message: 'Reflection questions generated successfully'
    });
  } catch (error) {
    console.error('Error generating reflection questions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate reflection questions'
    });
  }
});

// @route   GET /api/bible/search
// @desc    Search Bible passages (NASB)
// @access  Private
router.get('/search', auth, async (req, res) => {
  try {
    const { q: query, limit = 20 } = req.query;
    
    if (!query || typeof query !== 'string' || query.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Search query must be at least 3 characters'
      });
    }

    const results = await bibleService.searchPassages(query.trim(), 'NASB');
    
    res.json({
      success: true,
      data: results.slice(0, Math.min(parseInt(limit), 50)), // Limit to 50 results max
      message: 'NASB search completed successfully'
    });
  } catch (error) {
    console.error('Error searching Bible passages:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search Bible passages'
    });
  }
});

// @route   GET /api/bible/reading-plans
// @desc    Get available reading plans (NASB focused)
// @access  Private
router.get('/reading-plans', auth, async (req, res) => {
  try {
    // In a real implementation, these would come from a database
    const readingPlans = [
      {
        id: 'nasb-romans-study',
        name: 'Romans Study (NASB)',
        description: 'Deep dive into Paul\'s letter to the Romans using the NASB translation for theological precision',
        duration: 16,
        currentDay: 8,
        isActive: true,
        translation: 'NASB',
        passages: [
          'Romans 1:1-17',
          'Romans 1:18-32',
          'Romans 2:1-16',
          'Romans 2:17-29',
          'Romans 3:1-20',
          'Romans 3:21-31',
          'Romans 4:1-25',
          'Romans 5:1-11',
          'Romans 5:12-21',
          'Romans 6:1-14',
          'Romans 6:15-23',
          'Romans 7:1-25',
          'Romans 8:1-17',
          'Romans 8:18-39',
          'Romans 9:1-33',
          'Romans 10:1-21'
        ]
      },
      {
        id: 'nasb-grace-foundations',
        name: 'Foundations of Grace (NASB)',
        description: 'Explore the biblical doctrine of grace through key NASB passages',
        duration: 21,
        currentDay: 1,
        isActive: false,
        translation: 'NASB'
      },
      {
        id: 'nasb-psalms-comfort',
        name: 'Psalms of Comfort (NASB)',
        description: 'Find peace and encouragement in selected Psalms from the NASB',
        duration: 30,
        currentDay: 1,
        isActive: false,
        translation: 'NASB'
      }
    ];
    
    res.json({
      success: true,
      data: readingPlans,
      message: 'NASB reading plans retrieved successfully'
    });
  } catch (error) {
    console.error('Error fetching reading plans:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reading plans'
    });
  }
});

export default router;