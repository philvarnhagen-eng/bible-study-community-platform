import mongoose from 'mongoose';

const crossReferenceSchema = new mongoose.Schema({
  reference: {
    type: String,
    required: true
  },
  text: String,
  relevance: {
    type: String,
    enum: ['thematic', 'doctrinal', 'historical', 'prophetic', 'parallel'],
    default: 'thematic'
  }
});

const studyNoteSchema = new mongoose.Schema({
  verse: String, // Specific verse if applicable
  type: {
    type: String,
    enum: ['textual', 'historical', 'doctrinal', 'practical', 'linguistic'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  keywords: [String]
});

const biblePassageSchema = new mongoose.Schema({
  reference: {
    type: String,
    required: true,
    index: true
  },
  book: {
    type: String,
    required: true,
    index: true
  },
  chapter: {
    type: Number,
    required: true,
    index: true
  },
  startVerse: {
    type: Number,
    required: true
  },
  endVerse: {
    type: Number,
    required: true
  },
  translation: {
    type: String,
    default: 'NASB',
    enum: ['NASB', 'ESV', 'NIV', 'KJV', 'NKJV'],
    index: true
  },
  text: {
    type: String,
    required: true
  },
  verses: [{
    number: Number,
    text: String,
    footnotes: [String]
  }],
  crossReferences: [crossReferenceSchema],
  studyNotes: [studyNoteSchema],
  keywords: [String],
  themes: [String],
  readingPlan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ReadingPlan',
    index: true
  },
  date: {
    type: Date,
    index: true
  },
  testament: {
    type: String,
    enum: ['Old', 'New'],
    required: true
  },
  // NASB-specific features
  originalLanguage: {
    hebrew: String,
    greek: String,
    aramaic: String
  },
  textualNotes: [String], // For NASB textual accuracy notes
  translationNotes: [String], // For significant translation decisions
  manuscriptEvidence: {
    type: String,
    enum: ['strong', 'good', 'fair', 'weak']
  }
}, {
  timestamps: true
});

// Compound indexes for efficient queries
biblePassageSchema.index({ book: 1, chapter: 1, startVerse: 1 });
biblePassageSchema.index({ translation: 1, date: 1 });
biblePassageSchema.index({ readingPlan: 1, date: 1 });

// Virtual for full reference display
biblePassageSchema.virtual('fullReference').get(function() {
  if (this.startVerse === this.endVerse) {
    return `${this.book} ${this.chapter}:${this.startVerse}`;
  }
  return `${this.book} ${this.chapter}:${this.startVerse}-${this.endVerse}`;
});

// Method to get NASB-specific study data
biblePassageSchema.methods.getNASBStudyData = function() {
  return {
    textualAccuracy: this.manuscriptEvidence,
    originalLanguage: this.originalLanguage,
    translationNotes: this.translationNotes,
    textualNotes: this.textualNotes,
    crossReferences: this.crossReferences,
    studyNotes: this.studyNotes.filter(note => 
      ['textual', 'linguistic', 'doctrinal'].includes(note.type)
    )
  };
};

// Static method to find passages with strong textual evidence
biblePassageSchema.statics.findByTextualStrength = function(strength = 'strong') {
  return this.find({ 
    translation: 'NASB',
    manuscriptEvidence: strength 
  });
};

export default mongoose.model('BiblePassage', biblePassageSchema);