import React, { useState } from 'react';
import { PlusIcon, EyeIcon, EyeSlashIcon, ShareIcon, CalendarDaysIcon, MagnifyingGlassIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { HeartIcon } from '@heroicons/react/24/solid';
import { BIBLICAL_COUNSELING_PROMPTS, BIBLICAL_EMOTIONAL_CATEGORIES } from '../utils/constants.ts';

interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: Date;
  isPrivate: boolean;
  mood: 'grateful' | 'struggling' | 'peaceful' | 'questioning' | 'joyful';
  tags: string[];
}

const JournalPage: React.FC = () => {
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [newEntry, setNewEntry] = useState({
    title: '',
    content: '',
    isPrivate: true,
    mood: 'peaceful' as const,
    tags: [] as string[]
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMoodFilter, setSelectedMoodFilter] = useState('all');

  // Sample journal entries
  const [entries] = useState<JournalEntry[]>([
    {
      id: '1',
      title: 'Trusting in God\'s Plan',
      content: 'Today I\'m learning to trust God\'s timing. Even when I don\'t understand His ways, I know He works all things for good. Romans 8:28 continues to be such a comfort...',
      date: new Date('2024-01-15'),
      isPrivate: false,
      mood: 'peaceful',
      tags: ['trust', 'God\'s timing', 'Romans']
    },
    {
      id: '2',
      title: 'Struggling with Doubt',
      content: 'Having a difficult season where I\'m questioning some things. But I\'m grateful this is a safe space to be honest about my struggles...',
      date: new Date('2024-01-12'),
      isPrivate: true,
      mood: 'struggling',
      tags: ['doubt', 'honesty', 'safe space']
    },
    {
      id: '3',
      title: 'Grateful Heart',
      content: 'So many blessings to count today! God\'s goodness is evident in the small and big things alike.',
      date: new Date('2024-01-10'),
      isPrivate: false,
      mood: 'grateful',
      tags: ['gratitude', 'blessings', 'God\'s goodness']
    }
  ]);

  const moods = {
    grateful: { emoji: '🙏', color: 'text-prayer-gold', bg: 'bg-prayer-gold' },
    struggling: { emoji: '💔', color: 'text-red-500', bg: 'bg-red-500' },
    peaceful: { emoji: '🕊️', color: 'text-biblical-blue', bg: 'bg-biblical-blue' },
    questioning: { emoji: '🤔', color: 'text-purple-500', bg: 'bg-purple-500' },
    joyful: { emoji: '😊', color: 'text-grace-green', bg: 'bg-grace-green' }
  };

  const handleSaveEntry = () => {
    // In real app, this would save to database
    console.log('Saving entry:', newEntry);
    setShowNewEntry(false);
    setNewEntry({
      title: '',
      content: '',
      isPrivate: true,
      mood: 'peaceful',
      tags: []
    });
  };

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMood = selectedMoodFilter === 'all' || entry.mood === selectedMoodFilter;
    return matchesSearch && matchesMood;
  });

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Spiritual Journal</h1>
            <p className="text-gray-600 mt-1">
              A safe space to process your spiritual journey with honesty and grace
            </p>
          </div>
          <button
            onClick={() => setShowNewEntry(!showNewEntry)}
            className="flex items-center space-x-2 bg-biblical-blue text-white px-4 py-2 rounded-md hover:bg-biblical-purple transition-colors"
          >
            <PlusIcon className="h-5 w-5" />
            <span>New Entry</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search your journal entries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-biblical-blue focus:border-transparent"
            />
          </div>
          <select
            value={selectedMoodFilter}
            onChange={(e) => setSelectedMoodFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-biblical-blue focus:border-transparent"
          >
            <option value="all">All Moods</option>
            <option value="grateful">Grateful</option>
            <option value="peaceful">Peaceful</option>
            <option value="joyful">Joyful</option>
            <option value="questioning">Questioning</option>
            <option value="struggling">Struggling</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* New Entry Form */}
          {showNewEntry && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">New Journal Entry</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Entry Title (Optional)
                  </label>
                  <input
                    type="text"
                    value={newEntry.title}
                    onChange={(e) => setNewEntry({...newEntry, title: e.target.value})}
                    placeholder="Give your entry a title..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-biblical-blue focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    How are you feeling spiritually today?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(moods).map(([mood, config]) => (
                      <button
                        key={mood}
                        onClick={() => setNewEntry({...newEntry, mood: mood as any})}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-md border transition-colors ${
                          newEntry.mood === mood
                            ? `${config.bg} text-white border-transparent`
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <span>{config.emoji}</span>
                        <span className="capitalize">{mood}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Biblical Counseling Prompts based on mood */}
                {newEntry.mood && BIBLICAL_COUNSELING_PROMPTS[newEntry.mood] && (
                  <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-biblical-blue mb-2">
                      Biblical Reflection Questions for Your Current Mood:
                    </h4>
                    <div className="space-y-2">
                      {BIBLICAL_COUNSELING_PROMPTS[newEntry.mood].slice(0, 3).map((prompt, index) => (
                        <p key={index} className="text-sm text-gray-700">
                          • {prompt}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Your Thoughts & Biblical Reflection
                  </label>
                  <textarea
                    value={newEntry.content}
                    onChange={(e) => setNewEntry({...newEntry, content: e.target.value})}
                    placeholder="Share what's on your heart today, and consider the biblical questions above. This is your space to process your emotions and experiences through the lens of God's Word. Remember, there's no judgment here - only grace and truth."
                    className="reflection-input min-h-40"
                    rows={8}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={newEntry.isPrivate}
                        onChange={(e) => setNewEntry({...newEntry, isPrivate: e.target.checked})}
                        className="rounded border-gray-300 text-biblical-blue focus:ring-biblical-blue"
                      />
                      <span className="text-sm text-gray-700">Keep this entry private</span>
                    </label>
                  </div>
                  
                  <div className="space-x-2">
                    <button
                      onClick={() => setShowNewEntry(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveEntry}
                      className="px-4 py-2 bg-grace-green text-white rounded-md hover:bg-green-600 transition-colors"
                    >
                      Save Entry
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Journal Entries */}
          <div className="space-y-4">
            {filteredEntries.map((entry) => {
              const moodConfig = moods[entry.mood];
              return (
                <div key={entry.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{moodConfig.emoji}</span>
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {entry.title || 'Untitled Entry'}
                        </h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <CalendarDaysIcon className="h-4 w-4" />
                          <span>{entry.date.toLocaleDateString()}</span>
                          <span className="flex items-center space-x-1">
                            {entry.isPrivate ? <EyeSlashIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                            <span>{entry.isPrivate ? 'Private' : 'Shared'}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="text-gray-400 hover:text-grace-green transition-colors">
                        <HeartIcon className="h-5 w-5" />
                      </button>
                      {!entry.isPrivate && (
                        <button className="text-gray-400 hover:text-biblical-blue transition-colors">
                          <ShareIcon className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed mb-3">
                    {entry.content}
                  </p>
                  
                  {entry.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {entry.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            
            {filteredEntries.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <CalendarDaysIcon className="h-12 w-12 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-600 mb-2">No entries found</h3>
                <p className="text-gray-500">
                  {searchTerm || selectedMoodFilter !== 'all' 
                    ? 'Try adjusting your search or filter'
                    : 'Start your spiritual journey by creating your first journal entry'
                  }
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Journal Stats */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Your Journey</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Entries</span>
                <span className="font-semibold text-biblical-blue">23</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">This Month</span>
                <span className="font-semibold text-grace-green">8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Longest Streak</span>
                <span className="font-semibold text-prayer-gold">12 days</span>
              </div>
            </div>
          </div>

          {/* Biblical Counseling Prompts */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <BookOpenIcon className="h-5 w-5 mr-2 text-biblical-blue" />
              Biblical Reflection Prompts
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Scripture-based questions to help process your emotions and experiences biblically
            </p>
            
            {/* Mood-based prompts */}
            <div className="space-y-3">
              <div className="p-3 bg-biblical-blue bg-opacity-10 rounded-lg">
                <h4 className="text-sm font-semibold text-biblical-blue mb-2">For Times of Struggle:</h4>
                <p className="text-sm text-gray-700">
                  "How might God be using this trial to conform you to Christ's image? (Romans 8:28-29)"
                </p>
              </div>
              <div className="p-3 bg-grace-green bg-opacity-10 rounded-lg">
                <h4 className="text-sm font-semibold text-grace-green mb-2">For Times of Gratitude:</h4>
                <p className="text-sm text-gray-700">
                  "What specific attributes of God are you thankful for right now?"
                </p>
              </div>
              <div className="p-3 bg-prayer-gold bg-opacity-10 rounded-lg">
                <h4 className="text-sm font-semibold text-prayer-gold mb-2">For Times of Peace:</h4>
                <p className="text-sm text-gray-700">
                  "What biblical truths are contributing to your sense of peace today?"
                </p>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-800 mb-1">William MacDonald's Approach:</h4>
              <p className="text-xs text-gray-600">
                "True discipleship involves honest self-examination in light of God's Word, 
                leading to practical application and spiritual growth."
              </p>
            </div>
          </div>

          {/* Biblical Emotional Processing */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Biblical Emotional Categories
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Understanding common emotional experiences through a biblical lens
            </p>
            
            <div className="space-y-3">
              {Object.entries(BIBLICAL_EMOTIONAL_CATEGORIES).map(([key, category]) => (
                <details key={key} className="border border-gray-200 rounded-lg p-3">
                  <summary className="font-medium text-gray-800 cursor-pointer capitalize">
                    {key}: {category.description}
                  </summary>
                  <div className="mt-2 space-y-2">
                    <p className="text-sm text-gray-700">{category.counsel}</p>
                    <div className="text-xs text-biblical-blue">
                      <strong>Key Scriptures:</strong> {category.scriptures.join(', ')}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-medium text-green-800 mb-2">Safe Space Promise</h4>
            <p className="text-sm text-green-700">
              Your private entries are completely secure. Only you can see them unless you choose to share. 
              We believe in creating a safe space for honest spiritual reflection.
            </p>
          </div>

          {/* Encouragement */}
          <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2 text-biblical-blue">
              Keep Going
            </h3>
            <p className="text-sm text-gray-700">
              Journaling is a beautiful way to process your walk with God. Don't worry about 
              writing perfectly - just write honestly. God treasures your authentic heart.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalPage;