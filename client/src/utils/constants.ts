export const BIBLE_BOOKS = [
  // Old Testament
  'Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy',
  'Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel',
  '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles',
  'Ezra', 'Nehemiah', 'Esther', 'Job', 'Psalms', 'Proverbs',
  'Ecclesiastes', 'Song of Solomon', 'Isaiah', 'Jeremiah', 'Lamentations',
  'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos', 'Obadiah',
  'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah',
  'Haggai', 'Zechariah', 'Malachi',
  
  // New Testament
  'Matthew', 'Mark', 'Luke', 'John', 'Acts',
  'Romans', '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians',
  'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians',
  '1 Timothy', '2 Timothy', 'Titus', 'Philemon', 'Hebrews',
  'James', '1 Peter', '2 Peter', '1 John', '2 John', '3 John',
  'Jude', 'Revelation'
];

export const MOOD_CONFIGS = {
  grateful: { 
    emoji: '🙏', 
    color: 'text-yellow-600', 
    bg: 'bg-yellow-500',
    label: 'Grateful',
    description: 'Feeling thankful and blessed'
  },
  struggling: { 
    emoji: '💔', 
    color: 'text-red-500', 
    bg: 'bg-red-500',
    label: 'Struggling',
    description: 'Going through a difficult time'
  },
  peaceful: { 
    emoji: '🕊️', 
    color: 'text-blue-500', 
    bg: 'bg-blue-500',
    label: 'Peaceful',
    description: 'Feeling calm and centered in God'
  },
  questioning: { 
    emoji: '🤔', 
    color: 'text-purple-500', 
    bg: 'bg-purple-500',
    label: 'Questioning',
    description: 'Seeking understanding and wisdom'
  },
  joyful: { 
    emoji: '😊', 
    color: 'text-green-500', 
    bg: 'bg-green-500',
    label: 'Joyful',
    description: 'Celebrating God\'s goodness'
  }
};

export const PRAYER_CATEGORIES = {
  health: { 
    label: 'Health & Healing', 
    icon: '💚', 
    color: 'bg-green-500',
    description: 'Physical, mental, and emotional healing'
  },
  family: { 
    label: 'Family & Relationships', 
    icon: '👨‍👩‍👧‍👦', 
    color: 'bg-blue-500',
    description: 'Family matters and relationships'
  },
  work: { 
    label: 'Work & Career', 
    icon: '💼', 
    color: 'bg-purple-500',
    description: 'Career decisions and workplace challenges'
  },
  spiritual: { 
    label: 'Spiritual Growth', 
    icon: '🙏', 
    color: 'bg-yellow-500',
    description: 'Faith journey and spiritual development'
  },
  other: { 
    label: 'Other', 
    icon: '💭', 
    color: 'bg-gray-500',
    description: 'Other prayer needs'
  }
};

export const POST_TYPES = {
  reflection: { 
    label: 'Reflection', 
    color: 'bg-blue-500', 
    icon: '💭',
    description: 'Share your spiritual insights'
  },
  question: { 
    label: 'Question', 
    color: 'bg-purple-500', 
    icon: '❓',
    description: 'Ask for understanding or guidance'
  },
  encouragement: { 
    label: 'Encouragement', 
    color: 'bg-green-500', 
    icon: '💪',
    description: 'Encourage fellow believers'
  },
  prayer_request: { 
    label: 'Prayer Request', 
    color: 'bg-yellow-500', 
    icon: '🙏',
    description: 'Request prayer from the community'
  }
};

export const TRUST_LEVELS = {
  public: {
    label: 'Public',
    icon: '🌍',
    description: 'Visible to all community members'
  },
  trusted_circle: {
    label: 'Trusted Circle',
    icon: '👥',
    description: 'Only close friends in your groups'
  },
  private: {
    label: 'Private',
    icon: '🔒',
    description: 'Only you and selected prayer partners'
  }
};

export const BIBLICAL_THEMES = [
  'Faith', 'Hope', 'Love', 'Grace', 'Mercy', 'Forgiveness',
  'Trust', 'Wisdom', 'Peace', 'Joy', 'Strength', 'Patience',
  'Humility', 'Gratitude', 'Salvation', 'Redemption', 'Sanctification',
  'Prayer', 'Worship', 'Service', 'Community', 'Fellowship',
  'Biblical Covenants', 'Israel and Church', 'Prophecy', 'Second Coming',
  'Rapture', 'Millennium', 'Biblical Covenants', 'Eschatology'
];

export const BIBLICAL_READING_PLANS = {
  'church-age-doctrine': {
    title: 'Church Age Doctrine',
    description: 'Understanding the unique calling and position of the Church in God\'s program',
    duration: '4 weeks',
    focus: 'Understanding the Church\'s unique role in God\'s biblical program',
    passages: [
      { reference: 'Ephesians 1:1-23', theme: 'The Church\'s Heavenly Calling' },
      { reference: 'Ephesians 2:11-22', theme: 'One New Man - Church Distinctiveness' },
      { reference: 'Ephesians 3:1-12', theme: 'The Mystery of the Church' },
      { reference: 'Colossians 1:24-29', theme: 'Christ and His Body' },
      { reference: '1 Corinthians 12:12-27', theme: 'The Body of Christ' },
      { reference: 'Romans 11:25-32', theme: 'Israel\'s Future and Church\'s Role' }
    ]
  },
  'biblical-prophecy': {
    title: 'Biblical Prophecy and End Times',
    description: 'Studying prophetic Scripture with careful biblical interpretation',
    duration: '6 weeks',
    focus: 'Understanding God\'s prophetic program for Israel, the Church, and the nations',
    passages: [
      { reference: 'Daniel 9:24-27', theme: 'The Seventy Weeks Prophecy' },
      { reference: '1 Thessalonians 4:13-18', theme: 'The Rapture of the Church' },
      { reference: 'Revelation 3:10', theme: 'Church Kept from the Tribulation' },
      { reference: 'Matthew 24:1-31', theme: 'The Olivet Discourse and Israel' },
      { reference: 'Revelation 19:11-21', theme: 'The Second Coming of Christ' },
      { reference: 'Revelation 20:1-10', theme: 'The Millennial Kingdom' }
    ]
  },
  'israel-and-church': {
    title: 'Israel and the Church: God\'s Two Peoples',
    description: 'Examining the biblical distinction between Israel and the Church',
    duration: '5 weeks',
    focus: 'Understanding God\'s separate programs for Israel and the Church',
    passages: [
      { reference: 'Genesis 12:1-3', theme: 'The Abrahamic Covenant with Israel' },
      { reference: 'Romans 9:1-5', theme: 'Israel\'s Unique Position' },
      { reference: 'Romans 11:1-12', theme: 'Israel\'s Temporary Setting Aside' },
      { reference: 'Ephesians 2:11-16', theme: 'The Church as One New Man' },
      { reference: 'Romans 11:25-29', theme: 'Israel\'s Future Restoration' },
      { reference: 'Zechariah 12:10-14', theme: 'Israel\'s Recognition of Messiah' }
    ]
  },
  'biblical-covenants': {
    title: 'Understanding Biblical Covenants',
    description: 'A biblical approach to understanding God\'s covenants throughout Scripture',
    duration: '8 weeks',
    focus: 'Distinguishing between conditional and unconditional covenants',
    passages: [
      { reference: 'Genesis 9:8-17', theme: 'The Noahic Covenant' },
      { reference: 'Genesis 12:1-3; 15:1-21', theme: 'The Abrahamic Covenant' },
      { reference: 'Exodus 19:1-8', theme: 'The Mosaic Covenant (Law)' },
      { reference: '2 Samuel 7:12-16', theme: 'The Davidic Covenant' },
      { reference: 'Jeremiah 31:31-34', theme: 'The New Covenant with Israel' },
      { reference: 'Hebrews 8:6-13', theme: 'The New Covenant and the Church' }
    ]
  }
};

export const ENCOURAGEMENT_VERSES = [
  {
    reference: 'Jeremiah 29:11',
    text: 'For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, to give you hope and a future.'
  },
  {
    reference: 'Romans 8:28',
    text: 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.'
  },
  {
    reference: 'Philippians 4:13',
    text: 'I can do all this through him who gives me strength.'
  },
  {
    reference: 'Isaiah 41:10',
    text: 'So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.'
  },
  {
    reference: 'Proverbs 3:5-6',
    text: 'Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.'
  },
  {
    reference: '2 Corinthians 12:9',
    text: 'But he said to me, "My grace is sufficient for you, for my power is made perfect in weakness." Therefore I will boast all the more gladly about my weaknesses, so that Christ\'s power may rest on me.'
  }
];

export const REFLECTION_PROMPTS = [
  'How did you see God working in your life today?',
  'What is God teaching you through your current circumstances?',
  'How have you experienced God\'s grace this week?',
  'What are you grateful for in this season of life?',
  'How can you apply today\'s Scripture to your daily life?',
  'What areas of your life need God\'s healing touch?',
  'How is God calling you to grow spiritually?',
  'What prayers has God answered recently?',
  'How can you serve others in your community?',
  'What spiritual disciplines would benefit your walk with God?'
];

export const BIBLICAL_COUNSELING_PROMPTS = {
  struggling: [
    'What does Scripture say about your current struggle? (Look up relevant verses)',
    'How might God be using this trial to conform you to Christ\'s image? (Romans 8:28-29)',
    'What lies might you be believing, and what biblical truths counter them?',
    'How can you practice biblical thinking in this situation? (Philippians 4:8)',
    'What sin patterns, if any, need to be addressed through God\'s grace?',
    'How can you apply 1 Peter 5:7 - casting your anxieties on Him because He cares for you?'
  ],
  grateful: [
    'How does recognizing God\'s goodness change your perspective today?',
    'What specific attributes of God are you thankful for right now?',
    'How can you use this gratitude to encourage someone else in their faith?',
    'What does Ephesians 5:20 teach about giving thanks in all circumstances?',
    'How has God\'s faithfulness in the past encourage you for the future?'
  ],
  peaceful: [
    'What biblical truths are contributing to your sense of peace today?',
    'How can you cultivate and maintain this peace according to Philippians 4:6-7?',
    'What would it look like to be a peacemaker in your relationships? (Matthew 5:9)',
    'How can this peace be a testimony to others of God\'s presence in your life?'
  ],
  questioning: [
    'What specific questions are you wrestling with, and where might Scripture provide answers?',
    'How can you follow the example of the Bereans in Acts 17:11 in your search for truth?',
    'What mature believers could you approach for biblical counsel and wisdom?',
    'How does James 1:5 encourage you in seeking God\'s wisdom?',
    'What does Proverbs say about seeking counsel and wisdom?'
  ],
  joyful: [
    'What is the source of your joy today - is it circumstantial or rooted in Christ?',
    'How does Nehemiah 8:10 apply: "The joy of the Lord is your strength"?',
    'How can you share this joy with others while pointing them to Christ?',
    'What does Philippians 4:4 teach about rejoicing in the Lord always?'
  ]
};

export const BIBLICAL_EMOTIONAL_CATEGORIES = {
  temptation: {
    description: 'Facing enticement to sin',
    scriptures: ['1 Corinthians 10:13', 'James 1:13-15', 'Hebrews 4:15-16'],
    counsel: 'Remember that temptation itself is not sin. Christ was tempted yet without sin. God provides a way of escape.'
  },
  trial: {
    description: 'Experiencing difficult circumstances from God\'s hand',
    scriptures: ['James 1:2-4', '1 Peter 1:6-7', 'Romans 8:28'],
    counsel: 'Trials are God\'s tools for spiritual growth. He uses them to develop perseverance and Christ-like character.'
  },
  anxiety: {
    description: 'Worrying about future or current circumstances',
    scriptures: ['Philippians 4:6-7', 'Matthew 6:25-34', '1 Peter 5:7'],
    counsel: 'Anxiety is addressed through prayer, thanksgiving, and trusting God\'s sovereign care over all circumstances.'
  },
  anger: {
    description: 'Righteous or sinful anger',
    scriptures: ['Ephesians 4:26-27', 'James 1:19-20', 'Proverbs 29:11'],
    counsel: 'Distinguish between righteous anger at sin and selfish anger. Process anger quickly and biblically.'
  },
  depression: {
    description: 'Deep sadness, hopelessness, or despair',
    scriptures: ['Psalm 42:5-11', '2 Corinthians 1:3-4', 'Psalm 34:18'],
    counsel: 'God draws near to the broken-hearted. Depression may have spiritual, physical, or circumstantial causes that need addressing.'
  }
};

export const COMMUNITY_GUIDELINES = [
  'Share authentically and with grace',
  'Encourage one another in love',
  'Respect different spiritual journeys',
  'Maintain biblical truth with love',
  'Keep conversations edifying and helpful',
  'Protect the privacy of prayer requests',
  'Show patience with those who are struggling',
  'Celebrate answered prayers together'
];

export const APP_CONSTANTS = {
  MAX_JOURNAL_ENTRY_LENGTH: 5000,
  MAX_PRAYER_REQUEST_LENGTH: 1000,
  MAX_COMMUNITY_POST_LENGTH: 2000,
  DEFAULT_PAGINATION_LIMIT: 20,
  MOBILE_BREAKPOINT: 768,
  TABLET_BREAKPOINT: 1024,
};