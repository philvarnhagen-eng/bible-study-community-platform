import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  avatar: {
    type: String,
    default: function() {
      return `${this.firstName.charAt(0)}${this.lastName.charAt(0)}`;
    }
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  role: {
    type: String,
    enum: ['user', 'moderator', 'admin'],
    default: 'user'
  },
  profile: {
    bio: String,
    denomination: String,
    spiritualGifts: [String],
    favoriteVerses: [String],
    prayerLanguages: [String]
  },
  spiritualJourney: {
    currentReadingPlan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ReadingPlan'
    },
    daysActive: {
      type: Number,
      default: 0
    },
    totalReflections: {
      type: Number,
      default: 0
    },
    communityPosts: {
      type: Number,
      default: 0
    },
    prayerRequests: {
      type: Number,
      default: 0
    },
    longestStreak: {
      type: Number,
      default: 0
    },
    currentStreak: {
      type: Number,
      default: 0
    },
    lastActiveDate: Date
  },
  preferences: {
    emailNotifications: {
      type: Boolean,
      default: true
    },
    communityVisibility: {
      type: String,
      enum: ['public', 'friends', 'private'],
      default: 'public'
    },
    prayerReminders: {
      enabled: {
        type: Boolean,
        default: true
      },
      times: [{
        hour: Number,
        minute: Number
      }]
    }
  },
  trustedCircle: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  blockedUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  lastLogin: Date,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: {
    transform(doc, ret) {
      delete ret.password;
      delete ret.__v;
      return ret;
    }
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Generate display name
userSchema.virtual('displayName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Generate initials for avatar
userSchema.virtual('initials').get(function() {
  return `${this.firstName.charAt(0)}${this.lastName.charAt(0)}`.toUpperCase();
});

// Update spiritual journey stats
userSchema.methods.updateSpiritualStats = function(action) {
  const today = new Date().toDateString();
  const lastActive = this.spiritualJourney.lastActiveDate?.toDateString();
  
  // Update streak
  if (lastActive !== today) {
    if (lastActive === new Date(Date.now() - 86400000).toDateString()) {
      // Yesterday - continue streak
      this.spiritualJourney.currentStreak += 1;
    } else {
      // Gap in activity - reset streak
      this.spiritualJourney.currentStreak = 1;
    }
    
    this.spiritualJourney.daysActive += 1;
    this.spiritualJourney.lastActiveDate = new Date();
    
    // Update longest streak
    if (this.spiritualJourney.currentStreak > this.spiritualJourney.longestStreak) {
      this.spiritualJourney.longestStreak = this.spiritualJourney.currentStreak;
    }
  }
  
  // Update specific action counters
  switch (action) {
    case 'reflection':
      this.spiritualJourney.totalReflections += 1;
      break;
    case 'community_post':
      this.spiritualJourney.communityPosts += 1;
      break;
    case 'prayer_request':
      this.spiritualJourney.prayerRequests += 1;
      break;
  }
};

export default mongoose.model('User', userSchema);