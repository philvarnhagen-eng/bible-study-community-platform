import React, { useState } from 'react';
import { UserGroupIcon, PlusIcon, ChatBubbleLeftRightIcon, HeartIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface CommunityPost {
  id: string;
  author: {
    name: string;
    avatar: string;
    isVerified: boolean;
  };
  content: string;
  type: 'reflection' | 'question' | 'encouragement' | 'prayer_request';
  timestamp: Date;
  likes: number;
  comments: number;
  isLiked: boolean;
  tags: string[];
  bibleReference?: string;
}

interface SmallGroup {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  isPrivate: boolean;
  lastActivity: Date;
  topic: string;
}

const CommunityPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'feed' | 'groups'>('feed');
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPost, setNewPost] = useState({
    content: '',
    type: 'reflection' as const,
    bibleReference: ''
  });

  // Sample community posts
  const [posts] = useState<CommunityPost[]>([
    {
      id: '1',
      author: {
        name: 'Sarah Johnson',
        avatar: 'SJ',
        isVerified: true
      },
      content: 'I\'ve been reflecting on Philippians 4:19 today: "And my God will meet all your needs according to the riches of his glory in Christ Jesus." Even in seasons of uncertainty, God\'s provision never fails. How has God provided for you in unexpected ways?',
      type: 'reflection',
      timestamp: new Date('2024-01-15T10:30:00'),
      likes: 12,
      comments: 8,
      isLiked: false,
      tags: ['provision', 'trust', 'Philippians'],
      bibleReference: 'Philippians 4:19'
    },
    {
      id: '2',
      author: {
        name: 'Michael Chen',
        avatar: 'MC',
        isVerified: false
      },
      content: 'Going through a difficult season and would really appreciate prayers for wisdom and peace. Not sure what direction to take in my career, but trusting God has a plan.',
      type: 'prayer_request',
      timestamp: new Date('2024-01-15T08:15:00'),
      likes: 24,
      comments: 15,
      isLiked: true,
      tags: ['prayer', 'guidance', 'career']
    },
    {
      id: '3',
      author: {
        name: 'Emily Rodriguez',
        avatar: 'ER',
        isVerified: true
      },
      content: 'Can someone help me understand the context of Romans 8:28? I know it says God works all things for good, but I\'m struggling to see how this applies when life feels overwhelming.',
      type: 'question',
      timestamp: new Date('2024-01-14T19:45:00'),
      likes: 8,
      comments: 12,
      isLiked: false,
      tags: ['Romans', 'understanding', 'help'],
      bibleReference: 'Romans 8:28'
    }
  ]);

  // Sample small groups
  const [groups] = useState<SmallGroup[]>([
    {
      id: '1',
      name: 'Young Professionals Bible Study',
      description: 'A supportive community for working professionals navigating faith in the workplace',
      memberCount: 15,
      isPrivate: false,
      lastActivity: new Date('2024-01-15'),
      topic: 'Career & Faith'
    },
    {
      id: '2',
      name: 'Romans Deep Dive',
      description: 'Studying Paul\'s letter to the Romans verse by verse with grace and understanding',
      memberCount: 8,
      isPrivate: true,
      lastActivity: new Date('2024-01-14'),
      topic: 'Bible Study'
    },
    {
      id: '3',
      name: 'Prayer Warriors',
      description: 'Committed to lifting each other up in prayer and sharing testimonies',
      memberCount: 23,
      isPrivate: false,
      lastActivity: new Date('2024-01-15'),
      topic: 'Prayer & Support'
    }
  ]);

  const postTypes = {
    reflection: { label: 'Reflection', color: 'bg-biblical-blue', icon: '💭' },
    question: { label: 'Question', color: 'bg-purple-500', icon: '❓' },
    encouragement: { label: 'Encouragement', color: 'bg-grace-green', icon: '💪' },
    prayer_request: { label: 'Prayer Request', color: 'bg-prayer-gold', icon: '🙏' }
  };

  const handleLike = (postId: string) => {
    // In real app, this would update the database
    console.log('Liked post:', postId);
  };

  const handleSubmitPost = () => {
    // In real app, this would save to database
    console.log('Submitting post:', newPost);
    setShowNewPost(false);
    setNewPost({ content: '', type: 'reflection', bibleReference: '' });
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Community</h1>
            <p className="text-gray-600 mt-1">
              Building authentic relationships through shared spiritual growth
            </p>
          </div>
          <button
            onClick={() => setShowNewPost(!showNewPost)}
            className="flex items-center space-x-2 bg-biblical-blue text-white px-4 py-2 rounded-md hover:bg-biblical-purple transition-colors"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Share</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('feed')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'feed'
                  ? 'border-biblical-blue text-biblical-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Community Feed
            </button>
            <button
              onClick={() => setActiveTab('groups')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'groups'
                  ? 'border-biblical-blue text-biblical-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Small Groups
            </button>
          </nav>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* New Post Form */}
          {showNewPost && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Share with Community</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    What would you like to share?
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {Object.entries(postTypes).map(([type, config]) => (
                      <button
                        key={type}
                        onClick={() => setNewPost({...newPost, type: type as any})}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-md border transition-colors ${
                          newPost.type === type
                            ? `${config.color} text-white border-transparent`
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <span>{config.icon}</span>
                        <span>{config.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {(newPost.type === 'reflection' || newPost.type === 'question') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Bible Reference (Optional)
                    </label>
                    <input
                      type="text"
                      value={newPost.bibleReference}
                      onChange={(e) => setNewPost({...newPost, bibleReference: e.target.value})}
                      placeholder="e.g., Romans 8:28, Philippians 4:13"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-biblical-blue focus:border-transparent"
                    />
                  </div>
                )}

                <div>
                  <textarea
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                    placeholder="Share your heart with the community. Remember, this is a safe space for authentic spiritual conversation..."
                    className="reflection-input min-h-32"
                    rows={6}
                  />
                </div>

                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600">
                    Your post will be visible to all community members
                  </p>
                  <div className="space-x-2">
                    <button
                      onClick={() => setShowNewPost(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSubmitPost}
                      disabled={!newPost.content.trim()}
                      className="px-4 py-2 bg-grace-green text-white rounded-md hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Content based on active tab */}
          {activeTab === 'feed' && (
            <div className="space-y-4">
              {posts.map((post) => {
                const postTypeConfig = postTypes[post.type];
                return (
                  <div key={post.id} className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-start space-x-3 mb-4">
                      <div className="w-10 h-10 bg-biblical-blue text-white rounded-full flex items-center justify-center font-semibold">
                        {post.author.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-800">{post.author.name}</h3>
                          {post.author.isVerified && (
                            <span className="text-xs bg-biblical-blue text-white px-2 py-1 rounded-full">
                              Verified
                            </span>
                          )}
                          <span className={`text-xs px-2 py-1 rounded-full text-white ${postTypeConfig.color}`}>
                            {postTypeConfig.icon} {postTypeConfig.label}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {post.timestamp.toLocaleDateString()} at {post.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>

                    {post.bibleReference && (
                      <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-3 mb-4">
                        <div className="flex items-center space-x-2">
                          <BookOpenIcon className="h-4 w-4 text-biblical-blue" />
                          <span className="text-sm font-medium text-biblical-blue">{post.bibleReference}</span>
                        </div>
                      </div>
                    )}

                    <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>

                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => handleLike(post.id)}
                        className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors"
                      >
                        {post.isLiked ? (
                          <HeartSolidIcon className="h-5 w-5 text-red-500" />
                        ) : (
                          <HeartIcon className="h-5 w-5" />
                        )}
                        <span className="text-sm">{post.likes}</span>
                      </button>
                      
                      <button className="flex items-center space-x-2 text-gray-600 hover:text-biblical-blue transition-colors">
                        <ChatBubbleLeftRightIcon className="h-5 w-5" />
                        <span className="text-sm">{post.comments}</span>
                      </button>
                      
                      {post.type === 'prayer_request' && (
                        <button className="flex items-center space-x-2 text-prayer-gold hover:text-yellow-600 transition-colors">
                          <span className="text-sm">🙏 Praying</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'groups' && (
            <div className="space-y-4">
              {groups.map((group) => (
                <div key={group.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-12 bg-biblical-purple text-white rounded-lg flex items-center justify-center">
                        <UserGroupIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{group.name}</h3>
                        <p className="text-gray-600 text-sm mb-2">{group.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>{group.memberCount} members</span>
                          <span>{group.isPrivate ? '🔒 Private' : '🌍 Public'}</span>
                          <span>Topic: {group.topic}</span>
                        </div>
                      </div>
                    </div>
                    <button className="bg-biblical-blue text-white px-4 py-2 rounded-md hover:bg-biblical-purple transition-colors">
                      {group.isPrivate ? 'Request to Join' : 'Join Group'}
                    </button>
                  </div>
                  <div className="text-sm text-gray-600">
                    Last activity: {group.lastActivity.toLocaleDateString()}
                  </div>
                </div>
              ))}
              
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <UserGroupIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-600 mb-2">Create a Small Group</h3>
                <p className="text-gray-500 mb-4">
                  Start your own community focused on specific topics or Bible studies
                </p>
                <button className="bg-grace-green text-white px-6 py-2 rounded-md hover:bg-green-600 transition-colors">
                  Create Group
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Biblical Church Principles */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Biblical Community Principles
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Following New Testament patterns for authentic Christian fellowship (Alex Strauch's approach)
            </p>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start space-x-2">
                <span className="text-grace-green">✓</span>
                <span><strong>Love One Another</strong> - "By this all will know that you are My disciples" (John 13:35)</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-grace-green">✓</span>
                <span><strong>Bear One Another's Burdens</strong> - Galatians 6:2</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-grace-green">✓</span>
                <span><strong>Speak Truth in Love</strong> - Ephesians 4:15</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-grace-green">✓</span>
                <span><strong>Encourage One Another Daily</strong> - Hebrews 3:13</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-grace-green">✓</span>
                <span><strong>Build Up the Body</strong> - 1 Corinthians 14:26</span>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-grace-green">✓</span>
                <span><strong>Submit to One Another</strong> - Ephesians 5:21</span>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-biblical-blue bg-opacity-10 rounded-lg">
              <h4 className="text-sm font-semibold text-biblical-blue mb-1">New Testament Community</h4>
              <p className="text-xs text-gray-700">
                "They were continually devoting themselves to the apostles' teaching and to fellowship, 
                to the breaking of bread and to prayer." - Acts 2:42
              </p>
            </div>
          </div>

          {/* Featured Groups */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Featured Groups
            </h3>
            <div className="space-y-3">
              {groups.slice(0, 2).map((group) => (
                <div key={group.id} className="border border-gray-200 rounded-lg p-3">
                  <h4 className="font-medium text-gray-800 text-sm">{group.name}</h4>
                  <p className="text-xs text-gray-600 mb-2">{group.memberCount} members</p>
                  <button className="text-xs bg-biblical-blue text-white px-3 py-1 rounded hover:bg-biblical-purple transition-colors">
                    View
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Prayer Focus */}
          <div className="bg-prayer-gold bg-opacity-10 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2 text-prayer-gold">
              Community Prayer Focus
            </h3>
            <p className="text-sm text-gray-700">
              This week we're praying for unity in our community and wisdom for those facing 
              difficult decisions. Join us in lifting up our brothers and sisters.
            </p>
          </div>

          {/* Biblical Community Vision */}
          <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2 text-biblical-blue">
              Gospel-Centered Community (Timothy Keller)
            </h3>
            <p className="text-sm text-gray-700">
              "The gospel creates community because it centers us on the One who, though rich, became poor for our sake. 
              The gospel makes us willing to sacrifice for one another."
              <br /><br />
              <strong>Proverbs 27:17:</strong> "As iron sharpens iron, so one person sharpens another."
              <br /><br />
              Real spiritual growth happens in community where the gospel shapes every interaction. 
              Share openly, listen carefully, encourage boldly, and point each other to Christ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;