export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
  isVerified: boolean;
  joinedAt: Date;
  spiritualJourney?: {
    currentReadingPlan?: string;
    daysActive: number;
    totalReflections: number;
    communityPosts: number;
    prayerRequests: number;
  };
}

export interface BiblePassage {
  id?: string;
  reference: string;
  text: string;
  translation: string;
  book: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
  date?: Date;
  readingPlan?: string;
  testament?: 'Old' | 'New';
  keywords?: string[];
  themes?: string[];
  crossReferences?: CrossReference[];
  studyNotes?: StudyNote[];
  nasbFeatures?: NASBFeatures;
}

export interface CrossReference {
  reference: string;
  relevance: 'thematic' | 'doctrinal' | 'linguistic';
}

export interface StudyNote {
  type: 'doctrinal' | 'textual' | 'linguistic' | 'historical';
  content: string;
  keywords: string[];
}

export interface NASBFeatures {
  textualAccuracy: string;
  translationPhilosophy: string;
  originalLanguageInsights?: string;
  scholarlyNotes: StudyNote[];
  crossReferences: CrossReference[];
  studyRecommendations: string[];
}

export interface Reflection {
  id: string;
  userId: string;
  passageId?: string;
  bibleReference?: string;
  content: string;
  isPrivate: boolean;
  mood?: 'grateful' | 'struggling' | 'peaceful' | 'questioning' | 'joyful';
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  sharedWithCommunity: boolean;
}

export interface JournalEntry {
  id: string;
  userId: string;
  title?: string;
  content: string;
  mood: 'grateful' | 'struggling' | 'peaceful' | 'questioning' | 'joyful';
  isPrivate: boolean;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  reflectionQuestions?: string[];
}

export interface CommunityPost {
  id: string;
  authorId: string;
  author: {
    name: string;
    avatar: string;
    isVerified: boolean;
  };
  content: string;
  type: 'reflection' | 'question' | 'encouragement' | 'prayer_request';
  bibleReference?: string;
  tags: string[];
  likes: number;
  comments: number;
  isLiked: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SmallGroup {
  id: string;
  name: string;
  description: string;
  topic: string;
  isPrivate: boolean;
  memberCount: number;
  maxMembers?: number;
  leaderId: string;
  members: string[];
  createdAt: Date;
  lastActivity: Date;
  meetingSchedule?: {
    frequency: 'weekly' | 'biweekly' | 'monthly';
    dayOfWeek: number;
    time: string;
  };
}

export interface PrayerRequest {
  id: string;
  authorId: string;
  author: {
    name: string;
    avatar: string;
  };
  title: string;
  description: string;
  category: 'health' | 'family' | 'work' | 'spiritual' | 'other';
  isAnonymous: boolean;
  trustLevel: 'public' | 'trusted_circle' | 'private';
  isAnswered: boolean;
  prayerCount: number;
  isPrayedFor: boolean;
  createdAt: Date;
  updatedAt: Date;
  answeredAt?: Date;
  testimony?: string;
}

export interface Testimony {
  id: string;
  authorId: string;
  author: {
    name: string;
    avatar: string;
  };
  title: string;
  content: string;
  originalRequestId?: string;
  createdAt: Date;
  tags: string[];
}

export interface ReadingPlan {
  id: string;
  name: string;
  description: string;
  duration: number; // days
  passages: BiblePassage[];
  currentDay: number;
  isActive: boolean;
  startedAt?: Date;
  completedAt?: Date;
}

export interface SpiritualGrowthSummary {
  id: string;
  userId: string;
  weekStarting: Date;
  weekEnding: Date;
  stats: {
    daysRead: number;
    reflectionsWritten: number;
    communityEngagement: number;
    prayersOffered: number;
  };
  highlights: string[];
  encouragement: string;
  nextWeekGoals: string[];
  exportedAt?: Date;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}