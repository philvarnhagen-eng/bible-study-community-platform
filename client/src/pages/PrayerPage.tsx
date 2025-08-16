import React, { useState } from 'react';
import { HeartIcon, PlusIcon, CheckIcon, ClockIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface PrayerRequest {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  title: string;
  description: string;
  category: 'health' | 'family' | 'work' | 'spiritual' | 'other';
  isAnonymous: boolean;
  isAnswered: boolean;
  createdAt: Date;
  updatedAt: Date;
  prayerCount: number;
  isPrayedFor: boolean;
  trustLevel: 'public' | 'trusted_circle' | 'private';
}

interface Testimony {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  title: string;
  content: string;
  originalRequestId?: string;
  createdAt: Date;
}

const PrayerPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'requests' | 'testimonies' | 'my_prayers'>('requests');
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [newRequest, setNewRequest] = useState({
    title: '',
    description: '',
    category: 'spiritual' as const,
    isAnonymous: false,
    trustLevel: 'public' as const
  });

  // Sample prayer requests
  const [requests] = useState<PrayerRequest[]>([
    {
      id: '1',
      author: { name: 'Michael Chen', avatar: 'MC' },
      title: 'Career Direction and Peace',
      description: 'I\'m at a crossroads in my career and seeking God\'s guidance. Please pray for wisdom and peace as I make this important decision.',
      category: 'work',
      isAnonymous: false,
      isAnswered: false,
      createdAt: new Date('2024-01-15T10:00:00'),
      updatedAt: new Date('2024-01-15T10:00:00'),
      prayerCount: 23,
      isPrayedFor: true,
      trustLevel: 'public'
    },
    {
      id: '2',
      author: { name: 'Anonymous', avatar: 'A' },
      title: 'Healing for Family Member',
      description: 'My loved one is going through a difficult health challenge. Praying for healing, strength for our family, and trust in God\'s plan.',
      category: 'health',
      isAnonymous: true,
      isAnswered: false,
      createdAt: new Date('2024-01-14T15:30:00'),
      updatedAt: new Date('2024-01-14T15:30:00'),
      prayerCount: 45,
      isPrayedFor: false,
      trustLevel: 'public'
    },
    {
      id: '3',
      author: { name: 'Sarah Johnson', avatar: 'SJ' },
      title: 'Growing Closer to God',
      description: 'I want to deepen my relationship with Christ and overcome some spiritual struggles I\'ve been facing. Please pray for spiritual growth and perseverance.',
      category: 'spiritual',
      isAnonymous: false,
      isAnswered: true,
      createdAt: new Date('2024-01-10T09:15:00'),
      updatedAt: new Date('2024-01-13T14:20:00'),
      prayerCount: 31,
      isPrayedFor: true,
      trustLevel: 'trusted_circle'
    }
  ]);

  // Sample testimonies
  const [testimonies] = useState<Testimony[]>([
    {
      id: '1',
      author: { name: 'David Kim', avatar: 'DK' },
      title: 'God Provided the Perfect Job',
      content: 'After months of unemployment and uncertainty, God opened a door I never expected. The job aligns perfectly with my values and allows me to serve others. His timing is always perfect!',
      createdAt: new Date('2024-01-12T16:45:00')
    },
    {
      id: '2',
      author: { name: 'Emily Rodriguez', avatar: 'ER' },
      title: 'Healing and Renewed Faith',
      content: 'Thank you all for praying for my mother\'s surgery. Not only did it go perfectly, but this experience has brought our whole family closer to God. We\'ve seen His faithfulness in such a tangible way.',
      originalRequestId: '2',
      createdAt: new Date('2024-01-11T11:20:00')
    }
  ]);

  const categories = {
    health: { label: 'Health & Healing', icon: '💚', color: 'bg-green-500' },
    family: { label: 'Family & Relationships', icon: '👨‍👩‍👧‍👦', color: 'bg-blue-500' },
    work: { label: 'Work & Career', icon: '💼', color: 'bg-purple-500' },
    spiritual: { label: 'Spiritual Growth', icon: '🙏', color: 'bg-prayer-gold' },
    other: { label: 'Other', icon: '💭', color: 'bg-gray-500' }
  };

  const handlePrayFor = (requestId: string) => {
    console.log('Praying for request:', requestId);
  };

  const handleSubmitRequest = () => {
    console.log('Submitting prayer request:', newRequest);
    setShowNewRequest(false);
    setNewRequest({
      title: '',
      description: '',
      category: 'spiritual',
      isAnonymous: false,
      trustLevel: 'public'
    });
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Prayer Community</h1>
            <p className="text-gray-600 mt-1">
              Unite in prayer, share testimonies, and experience God's faithfulness together
            </p>
          </div>
          <button
            onClick={() => setShowNewRequest(!showNewRequest)}
            className="flex items-center space-x-2 bg-prayer-gold text-white px-4 py-2 rounded-md hover:bg-yellow-600 transition-colors"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Share Request</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('requests')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'requests'
                  ? 'border-prayer-gold text-prayer-gold'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Prayer Requests
            </button>
            <button
              onClick={() => setActiveTab('testimonies')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'testimonies'
                  ? 'border-prayer-gold text-prayer-gold'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Testimonies
            </button>
            <button
              onClick={() => setActiveTab('my_prayers')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'my_prayers'
                  ? 'border-prayer-gold text-prayer-gold'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              My Prayer List
            </button>
          </nav>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* New Prayer Request Form */}
          {showNewRequest && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Share Prayer Request</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Prayer Request Title
                  </label>
                  <input
                    type="text"
                    value={newRequest.title}
                    onChange={(e) => setNewRequest({...newRequest, title: e.target.value})}
                    placeholder="Brief title for your prayer request"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-prayer-gold focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {Object.entries(categories).map(([key, config]) => (
                      <button
                        key={key}
                        onClick={() => setNewRequest({...newRequest, category: key as any})}
                        className={`flex items-center space-x-2 p-3 rounded-md border transition-colors ${
                          newRequest.category === key
                            ? `${config.color} text-white border-transparent`
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <span>{config.icon}</span>
                        <span className="text-sm">{config.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={newRequest.description}
                    onChange={(e) => setNewRequest({...newRequest, description: e.target.value})}
                    placeholder="Share your heart and what you need prayer for. Be as specific as you're comfortable with."
                    className="reflection-input min-h-32"
                    rows={6}
                  />
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Privacy Level
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="trustLevel"
                          value="public"
                          checked={newRequest.trustLevel === 'public'}
                          onChange={(e) => setNewRequest({...newRequest, trustLevel: e.target.value as any})}
                          className="mr-2"
                        />
                        <span className="text-sm">🌍 Public - Visible to all community members</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="trustLevel"
                          value="trusted_circle"
                          checked={newRequest.trustLevel === 'trusted_circle'}
                          onChange={(e) => setNewRequest({...newRequest, trustLevel: e.target.value as any})}
                          className="mr-2"
                        />
                        <span className="text-sm">👥 Trusted Circle - Only close friends in your groups</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="trustLevel"
                          value="private"
                          checked={newRequest.trustLevel === 'private'}
                          onChange={(e) => setNewRequest({...newRequest, trustLevel: e.target.value as any})}
                          className="mr-2"
                        />
                        <span className="text-sm">🔒 Private - Only you and selected prayer partners</span>
                      </label>
                    </div>
                  </div>

                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={newRequest.isAnonymous}
                      onChange={(e) => setNewRequest({...newRequest, isAnonymous: e.target.checked})}
                      className="mr-2 rounded border-gray-300 text-prayer-gold focus:ring-prayer-gold"
                    />
                    <span className="text-sm text-gray-700">Post anonymously</span>
                  </label>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <p className="text-sm text-gray-600">
                    Your request will be shared with love and confidentiality
                  </p>
                  <div className="space-x-2">
                    <button
                      onClick={() => setShowNewRequest(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSubmitRequest}
                      disabled={!newRequest.title.trim() || !newRequest.description.trim()}
                      className="px-4 py-2 bg-prayer-gold text-white rounded-md hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Share Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Content based on active tab */}
          {activeTab === 'requests' && (
            <div className="space-y-4">
              {requests.map((request) => {
                const categoryConfig = categories[request.category];
                return (
                  <div key={request.id} className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-prayer-gold text-white rounded-full flex items-center justify-center font-semibold">
                          {request.author.avatar}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold text-gray-800">{request.author.name}</h3>
                            {request.isAnswered && (
                              <span className="bg-grace-green text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                                <CheckIcon className="h-3 w-3" />
                                <span>Answered</span>
                              </span>
                            )}
                            <span className={`text-xs px-2 py-1 rounded-full text-white ${categoryConfig.color}`}>
                              {categoryConfig.icon} {categoryConfig.label}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            {request.createdAt.toLocaleDateString()} • {request.trustLevel === 'public' ? '🌍 Public' : request.trustLevel === 'trusted_circle' ? '👥 Trusted Circle' : '🔒 Private'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <h4 className="text-lg font-semibold text-gray-800 mb-3">{request.title}</h4>
                    <p className="text-gray-700 leading-relaxed mb-4">{request.description}</p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => handlePrayFor(request.id)}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                            request.isPrayedFor
                              ? 'bg-prayer-gold text-white'
                              : 'border border-prayer-gold text-prayer-gold hover:bg-prayer-gold hover:text-white'
                          }`}
                        >
                          {request.isPrayedFor ? (
                            <HeartSolidIcon className="h-5 w-5" />
                          ) : (
                            <HeartIcon className="h-5 w-5" />
                          )}
                          <span className="text-sm">
                            {request.isPrayedFor ? 'Praying' : 'Pray'}
                          </span>
                        </button>
                        
                        <span className="text-sm text-gray-600">
                          {request.prayerCount} people praying
                        </span>
                      </div>

                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <ClockIcon className="h-4 w-4" />
                        <span>Updated {request.updatedAt.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'testimonies' && (
            <div className="space-y-4">
              {testimonies.map((testimony) => (
                <div key={testimony.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-grace-green">
                  <div className="flex items-start space-x-3 mb-4">
                    <div className="w-10 h-10 bg-grace-green text-white rounded-full flex items-center justify-center font-semibold">
                      {testimony.author.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{testimony.author.name}</h3>
                      <p className="text-sm text-gray-600">{testimony.createdAt.toLocaleDateString()}</p>
                    </div>
                  </div>

                  <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    ✨ {testimony.title}
                  </h4>
                  <p className="text-gray-700 leading-relaxed">{testimony.content}</p>

                  {testimony.originalRequestId && (
                    <div className="mt-4 p-3 bg-grace-green bg-opacity-10 rounded-lg">
                      <p className="text-sm text-grace-green font-medium">
                        🙏 This testimony is an answer to a previous prayer request
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'my_prayers' && (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <HeartIcon className="h-12 w-12 text-prayer-gold mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Your Prayer List</h3>
              <p className="text-gray-600 mb-4">
                Keep track of requests you're praying for and see how God answers
              </p>
              <button className="bg-prayer-gold text-white px-6 py-2 rounded-md hover:bg-yellow-600 transition-colors">
                View My Prayer List
              </button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Prayer Stats */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Prayer Community Impact
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Active Requests</span>
                <span className="font-semibold text-prayer-gold">47</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Answered Prayers</span>
                <span className="font-semibold text-grace-green">23</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">People Praying</span>
                <span className="font-semibold text-biblical-blue">156</span>
              </div>
            </div>
          </div>

          {/* Prayer Focus */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              This Week's Prayer Focus
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-prayer-gold bg-opacity-10 rounded-lg">
                <h4 className="font-medium text-prayer-gold mb-1">Unity in the Body</h4>
                <p className="text-sm text-gray-700">
                  Praying for unity and love among believers worldwide
                </p>
              </div>
              <div className="p-3 bg-grace-green bg-opacity-10 rounded-lg">
                <h4 className="font-medium text-grace-green mb-1">Healing Ministry</h4>
                <p className="text-sm text-gray-700">
                  Lifting up all health-related prayer requests
                </p>
              </div>
            </div>
          </div>

          {/* Prayer Reminders */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Daily Prayer Reminders
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-prayer-gold rounded-full"></span>
                <span className="text-gray-700">9:00 AM - Morning prayers</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-biblical-blue rounded-full"></span>
                <span className="text-gray-700">12:00 PM - Midday intercession</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-grace-green rounded-full"></span>
                <span className="text-gray-700">9:00 PM - Evening prayers</span>
              </div>
            </div>
          </div>

          {/* Encouragement */}
          <div className="bg-prayer-gold bg-opacity-10 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2 text-prayer-gold">
              The Power of United Prayer
            </h3>
            <p className="text-sm text-gray-700">
              "Again, truly I tell you that if two of you on earth agree about anything 
              they ask for, it will be done for them by my Father in heaven." - Matthew 18:19
              <br /><br />
              When we pray together, we join our hearts with the heart of God.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrayerPage;