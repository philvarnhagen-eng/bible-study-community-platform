import axios from 'axios';
import BiblePassage from '../models/BiblePassage.js';

class BibleService {
  constructor() {
    this.apiKey = process.env.BIBLE_API_KEY;
    this.baseURL = process.env.BIBLE_API_BASE_URL || 'https://api.scripture.api.bible';
    this.nasbId = 'de4e12af7f28f599-02'; // NASB Bible ID from API.Bible
    this.defaultTranslation = 'NASB';
    
    this.api = axios.create({
      baseURL: this.baseURL,
      headers: {
        'api-key': this.apiKey
      }
    });
    
    // Cross-reference mappings for common passages
    this.crossReferenceMappings = {
      'Romans 8:28': [
        { reference: 'Jeremiah 29:11', relevance: 'thematic' },
        { reference: 'Genesis 50:20', relevance: 'thematic' },
        { reference: 'Ephesians 1:11', relevance: 'doctrinal' }
      ],
      'John 3:16': [
        { reference: '1 John 4:9-10', relevance: 'thematic' },
        { reference: 'Romans 5:8', relevance: 'thematic' },
        { reference: 'Ephesians 2:8-9', relevance: 'doctrinal' }
      ],
      'Philippians 4:13': [
        { reference: '2 Corinthians 12:9', relevance: 'thematic' },
        { reference: 'Isaiah 40:31', relevance: 'thematic' },
        { reference: 'Ephesians 3:20', relevance: 'doctrinal' }
      ]
    };
    
    // NASB study notes for key passages
    this.nasbStudyNotes = {
      'Romans 8:28': [
        {
          type: 'doctrinal',
          content: 'The Greek word "synergeo" (work together) indicates God\'s sovereign orchestration of all circumstances for the believer\'s ultimate good.',
          keywords: ['sovereignty', 'providence', 'good']
        },
        {
          type: 'textual',
          content: 'The phrase "those who love God" defines the beneficiaries of this promise - genuine believers who demonstrate their faith through love.',
          keywords: ['love', 'calling', 'purpose']
        }
      ],
      'John 3:16': [
        {
          type: 'linguistic',
          content: 'The Greek "houtos" (so) emphasizes the manner of God\'s love - not the degree, but the way He expressed it through giving His Son.',
          keywords: ['love', 'manner', 'giving']
        },
        {
          type: 'doctrinal',
          content: 'The word "perish" (apollumi) means eternal destruction, not annihilation, emphasizing the gravity of rejection.',
          keywords: ['eternal life', 'perish', 'destruction']
        }
      ]
    };
  }

  async getPassage(reference, translation = 'NASB') {
    try {
      // First check if we have it in our database
      let passage = await BiblePassage.findOne({ 
        reference: reference,
        translation: translation 
      });

      if (passage) {
        return this.enhanceWithNASBFeatures(passage);
      }

      // Fetch from API if not in database
      const response = await this.api.get(`/v1/bibles/${this.nasbId}/passages/${reference}`, {
        params: {
          'content-type': 'text',
          'include-notes': true,
          'include-titles': true,
          'include-chapter-numbers': true,
          'include-verse-numbers': true
        }
      });

      const apiData = response.data.data;
      
      // Parse the passage data
      const parsedPassage = this.parseAPIResponse(apiData, reference);
      
      // Create and save to database
      passage = new BiblePassage({
        ...parsedPassage,
        translation: translation,
        crossReferences: this.getCrossReferences(reference),
        studyNotes: this.getStudyNotes(reference),
        manuscriptEvidence: 'strong', // NASB generally has strong manuscript evidence
        translationNotes: this.getTranslationNotes(reference),
        textualNotes: this.getTextualNotes(reference)
      });

      await passage.save();
      return this.enhanceWithNASBFeatures(passage);

    } catch (error) {
      console.error('Error fetching Bible passage:', error);
      throw new Error('Failed to fetch Bible passage');
    }
  }

  async getTodaysPassage(readingPlan = null) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    try {
      // Check if we have today's passage
      let passage = await BiblePassage.findOne({
        date: today,
        translation: this.defaultTranslation,
        ...(readingPlan && { readingPlan })
      });

      if (!passage) {
        // Generate today's passage based on reading plan or default schedule
        const reference = await this.generateTodaysReference(readingPlan);
        passage = await this.getPassage(reference);
        passage.date = today;
        await passage.save();
      }

      return this.enhanceWithNASBFeatures(passage);
    } catch (error) {
      console.error('Error getting today\'s passage:', error);
      throw new Error('Failed to get today\'s passage');
    }
  }

  parseAPIResponse(apiData, reference) {
    const { book, chapter, startVerse, endVerse } = this.parseReference(reference);
    
    return {
      reference: apiData.reference,
      book,
      chapter,
      startVerse,
      endVerse,
      text: apiData.content,
      verses: this.parseVerses(apiData.content),
      testament: this.getTestament(book),
      keywords: this.extractKeywords(apiData.content),
      themes: this.extractThemes(reference)
    };
  }

  parseReference(reference) {
    // Parse reference like "Romans 8:28-30" or "John 3:16"
    const match = reference.match(/^(\d?\s?\w+)\s+(\d+):(\d+)(?:-(\d+))?/);
    if (!match) throw new Error('Invalid reference format');

    return {
      book: match[1].trim(),
      chapter: parseInt(match[2]),
      startVerse: parseInt(match[3]),
      endVerse: match[4] ? parseInt(match[4]) : parseInt(match[3])
    };
  }

  parseVerses(text) {
    // Parse individual verses from the passage text
    const versePattern = /(\d+)\s+(.*?)(?=\d+\s+|$)/g;
    const verses = [];
    let match;

    while ((match = versePattern.exec(text)) !== null) {
      verses.push({
        number: parseInt(match[1]),
        text: match[2].trim()
      });
    }

    return verses;
  }

  getTestament(book) {
    const oldTestamentBooks = [
      'Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy',
      'Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel',
      '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles',
      'Ezra', 'Nehemiah', 'Esther', 'Job', 'Psalms', 'Proverbs',
      'Ecclesiastes', 'Song of Solomon', 'Isaiah', 'Jeremiah', 'Lamentations',
      'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos', 'Obadiah',
      'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah',
      'Haggai', 'Zechariah', 'Malachi'
    ];
    
    return oldTestamentBooks.includes(book) ? 'Old' : 'New';
  }

  getCrossReferences(reference) {
    return this.crossReferenceMappings[reference] || [];
  }

  getStudyNotes(reference) {
    return this.nasbStudyNotes[reference] || [];
  }

  getTranslationNotes(reference) {
    // Add specific NASB translation notes for key passages
    const translationNotes = {
      'Romans 8:28': [
        'NASB renders "work together" to emphasize God\'s active role in orchestrating events',
        'The phrase "called according to His purpose" maintains the divine initiative in salvation'
      ],
      'John 3:16': [
        'NASB consistently translates "believes" in the present tense, emphasizing ongoing faith',
        'The word "perish" accurately reflects the Greek apollumi, meaning eternal destruction'
      ]
    };
    
    return translationNotes[reference] || [];
  }

  getTextualNotes(reference) {
    // NASB textual accuracy notes
    const textualNotes = {
      'Romans 8:28': [
        'Based on strong manuscript evidence from Codex Vaticanus and Sinaiticus',
        'No significant textual variants affect the meaning of this passage'
      ]
    };
    
    return textualNotes[reference] || [];
  }

  extractKeywords(text) {
    // Extract biblical keywords for study
    const keywords = [];
    const keywordPatterns = [
      /\b(grace|faith|salvation|righteousness|justified?|sanctified?)\b/gi,
      /\b(love|mercy|compassion|forgiveness|redemption)\b/gi,
      /\b(holy|sacred|divine|eternal|glory)\b/gi
    ];

    keywordPatterns.forEach(pattern => {
      const matches = text.match(pattern);
      if (matches) {
        keywords.push(...matches.map(m => m.toLowerCase()));
      }
    });

    return [...new Set(keywords)]; // Remove duplicates
  }

  extractThemes(reference) {
    // Map passages to biblical themes
    const themeMapping = {
      'Romans 8:28': ['providence', 'sovereignty', 'good', 'purpose'],
      'John 3:16': ['love', 'salvation', 'eternal life', 'belief'],
      'Philippians 4:13': ['strength', 'sufficiency', 'contentment', 'Christ']
    };
    
    return themeMapping[reference] || [];
  }

  enhanceWithNASBFeatures(passage) {
    // Add NASB-specific enhancements
    return {
      ...passage.toObject(),
      nasbFeatures: {
        textualAccuracy: passage.manuscriptEvidence,
        translationPhilosophy: 'Formal equivalence with readability',
        originalLanguageInsights: passage.originalLanguage,
        scholarlyNotes: passage.studyNotes.filter(note => 
          ['textual', 'linguistic'].includes(note.type)
        ),
        crossReferences: passage.crossReferences,
        studyRecommendations: this.getStudyRecommendations(passage.reference)
      }
    };
  }

  getStudyRecommendations(reference) {
    return [
      'Compare with other formal equivalence translations (ESV, NKJV)',
      'Consult Hebrew/Greek lexicons for word studies',
      'Review historical and cultural context',
      'Examine cross-references for fuller understanding'
    ];
  }

  async generateTodaysReference(readingPlan) {
    // Simple implementation - would be more sophisticated with actual reading plans
    const passages = [
      'Romans 8:28-30',
      'John 3:16-17',
      'Philippians 4:13',
      'Isaiah 41:10',
      'Jeremiah 29:11',
      'Psalm 23:1-6',
      'Proverbs 3:5-6',
      '2 Corinthians 12:9'
    ];
    
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    return passages[dayOfYear % passages.length];
  }

  async searchPassages(query, translation = 'NASB') {
    try {
      const response = await this.api.get(`/v1/bibles/${this.nasbId}/search`, {
        params: {
          query,
          limit: 20,
          sort: 'relevance'
        }
      });

      return response.data.data.passages.map(passage => ({
        reference: passage.reference,
        text: passage.content,
        translation
      }));
    } catch (error) {
      console.error('Error searching passages:', error);
      throw new Error('Failed to search passages');
    }
  }
}

export default new BibleService();