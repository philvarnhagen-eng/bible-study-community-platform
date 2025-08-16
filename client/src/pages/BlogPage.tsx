import React, { useState } from 'react';
import { PlusIcon, CalendarDaysIcon, BookOpenIcon, EyeIcon, PencilIcon, LockClosedIcon, UserIcon } from '@heroicons/react/24/outline';
import { useAdmin } from '../contexts/AdminContext.tsx';
import AdminLoginModal from '../components/AdminLoginModal.tsx';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  date: Date;
  excerpt: string;
  published: boolean;
}

const BlogPage: React.FC = () => {
  const [showNewPost, setShowNewPost] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const { isAdminAuthenticated, logout } = useAdmin();
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    published: false
  });

  // Sample blog posts for demonstration
  const [posts] = useState<BlogPost[]>([
    {
      id: '1',
      title: 'Daily Study: Romans 8:28-30 - God\'s Sovereign Purpose',
      content: `**Scripture Focus: Romans 8:28-30 (NASB)**

"And we know that God causes all things to work together for good to those who love God, to those who are called according to His purpose. For those whom He foreknew, He also predestined to become conformed to the image of His Son, so that He would be the firstborn among many brethren; and these whom He predestined, He also called; and these whom He called, He also justified; and these whom He justified, He also glorified."

**Key Observations:**

1. **Divine Certainty** - "We know" indicates confident assurance
2. **Sovereign Orchestration** - God "causes" all things to work together
3. **Conditional Promise** - For "those who love God" and are "called according to His purpose"
4. **Ultimate Goal** - Conformity to Christ's image

**Practical Application:**

When facing trials, remember:
- God's sovereignty extends to all circumstances
- His purpose is your sanctification, not just your comfort
- The "good" is ultimately spiritual, not necessarily material
- Your current struggle fits into His eternal plan

**Prayer Focus:**
Lord, help me trust Your sovereign orchestration of my circumstances. When I cannot see Your purpose, help me remember that You are conforming me to Christ's image. Give me faith to believe that You truly work all things for my ultimate good.`,
      date: new Date('2024-01-15'),
      excerpt: 'Exploring God\'s sovereign purpose in all circumstances and how He works everything for our ultimate good...',
      published: true
    },
    {
      id: '2',
      title: 'Daily Study: Philippians 4:6-7 - Anxiety and Peace',
      content: `**Scripture Focus: Philippians 4:6-7 (NASB)**

"Be anxious for nothing, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. And the peace of God, which surpasses all comprehension, will guard your hearts and your minds in Christ Jesus."

**Key Observations:**

1. **Universal Command** - "Be anxious for nothing" - comprehensive scope
2. **Alternative Action** - Prayer, supplication, thanksgiving replace anxiety
3. **Divine Response** - God's peace as result of obedient prayer
4. **Supernatural Quality** - Peace "surpasses all comprehension"

**Practical Application:**

When anxiety strikes:
- Bring specific requests to God immediately
- Include thanksgiving even in difficult circumstances
- Expect God's peace as a supernatural guard
- Remember this peace transcends human understanding

**Personal Reflection:**
Today I applied this passage when facing [specific situation]. Instead of worrying, I chose to pray specifically about [details], and God's peace truly did guard my heart and mind.`,
      date: new Date('2024-01-12'),
      excerpt: 'Learning to replace anxiety with prayer and experience God\'s supernatural peace that guards our hearts...',
      published: true
    },
    {
      id: '3',
      title: 'Daily Study: Proverbs 3:5-6 - Trusting God\'s Direction',
      content: `**Scripture Focus: Proverbs 3:5-6 (NASB)**

"Trust in the LORD with all your heart and do not lean on your own understanding. In all your ways acknowledge Him, and He will make your paths straight."

**Key Observations:**

1. **Complete Trust** - "with all your heart" indicates total dependence
2. **Rejected Alternative** - "do not lean on your own understanding"
3. **Universal Application** - "in all your ways"
4. **Divine Promise** - "He will make your paths straight"

**Practical Application:**

Decision-making process:
- Start with Scripture, not human wisdom
- Seek God's will through prayer and His Word
- Trust His guidance even when it doesn't make sense
- Acknowledge His lordship in every area of life

**Prayer for Direction:**
Father, I choose to trust You completely rather than relying on my limited understanding. Help me acknowledge You in every decision and trust that You will direct my paths according to Your perfect will.`,
      date: new Date('2024-01-10'),
      excerpt: 'Understanding how to trust God\'s wisdom completely rather than leaning on our own understanding...',
      published: true
    }
  ]);

  const generateTodayTitle = () => {
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    return `Daily Study: ${dateStr}`;
  };

  const handleSavePost = () => {
    console.log('Saving post:', newPost);
    setShowNewPost(false);
    setNewPost({
      title: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      published: false
    });
  };

  const handlePublishPost = () => {
    console.log('Publishing post:', newPost);
    setShowNewPost(false);
    setNewPost({
      title: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      published: false
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (selectedPost) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setSelectedPost(null)}
              className="text-biblical-blue hover:underline flex items-center space-x-2"
            >
              <span>← Back to Blog</span>
            </button>
            <div className="flex items-center space-x-2 text-gray-600">
              <CalendarDaysIcon className="h-5 w-5" />
              <span>{formatDate(selectedPost.date)}</span>
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {selectedPost.title}
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {selectedPost.content}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center">
              <BookOpenIcon className="h-8 w-8 mr-3 text-biblical-blue" />
              My Daily Blog
              {isAdminAuthenticated && (
                <span className="ml-3 px-2 py-1 bg-grace-green text-white text-xs rounded-full flex items-center">
                  <UserIcon className="h-3 w-3 mr-1" />
                  Admin
                </span>
              )}
            </h1>
            <p className="text-gray-600 mt-2">
              {isAdminAuthenticated 
                ? "Share your daily Bible study insights and reflections with the community"
                : "Follow along with daily Bible study insights and practical applications"
              }
            </p>
          </div>
          <div className="flex items-center space-x-3">
            {isAdminAuthenticated ? (
              <>
                <button
                  onClick={() => setShowNewPost(!showNewPost)}
                  className="flex items-center space-x-2 bg-biblical-blue text-white px-6 py-3 rounded-md hover:bg-biblical-purple transition-colors"
                >
                  <PlusIcon className="h-5 w-5" />
                  <span>New Study Post</span>
                </button>
                <button
                  onClick={logout}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowAdminLogin(true)}
                className="flex items-center space-x-2 border border-biblical-blue text-biblical-blue px-6 py-3 rounded-md hover:bg-biblical-blue hover:text-white transition-colors"
              >
                <LockClosedIcon className="h-5 w-5" />
                <span>Admin Login</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* New Post Form - Admin Only */}
      {showNewPost && isAdminAuthenticated && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Create New Study Post</h2>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Post Title
                </label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  placeholder={generateTodayTitle()}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-biblical-blue focus:border-transparent"
                />
                <button
                  onClick={() => setNewPost({...newPost, title: generateTodayTitle()})}
                  className="mt-1 text-sm text-biblical-blue hover:underline"
                >
                  Use today's date
                </button>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Study Date
                </label>
                <input
                  type="date"
                  value={newPost.date}
                  onChange={(e) => setNewPost({...newPost, date: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-biblical-blue focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Study Content
              </label>
              <p className="text-sm text-gray-600 mb-3">
                Paste your complete study content here. Formatting will be preserved (bold, italics, line breaks).
              </p>
              <textarea
                value={newPost.content}
                onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                placeholder="**Scripture Focus: [Passage] (NASB)**

[Paste or type your complete Bible study content here...]

**Key Observations:**
1. 
2. 
3. 

**Practical Application:**

**Prayer Focus:**"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-biblical-blue focus:border-transparent font-mono text-sm"
                rows={20}
                style={{ minHeight: '400px' }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={newPost.published}
                    onChange={(e) => setNewPost({...newPost, published: e.target.checked})}
                    className="rounded border-gray-300 text-biblical-blue focus:ring-biblical-blue"
                  />
                  <span className="text-sm text-gray-700">Publish immediately</span>
                </label>
              </div>
              
              <div className="space-x-3">
                <button
                  onClick={() => setShowNewPost(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSavePost}
                  className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                >
                  Save Draft
                </button>
                <button
                  onClick={handlePublishPost}
                  className="px-6 py-2 bg-biblical-blue text-white rounded-md hover:bg-biblical-purple transition-colors"
                >
                  Publish Study
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Blog Posts List */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {posts
            .filter(post => post.published)
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 
                      className="text-xl font-semibold text-gray-800 mb-2 hover:text-biblical-blue cursor-pointer transition-colors"
                      onClick={() => setSelectedPost(post)}
                    >
                      {post.title}
                    </h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center space-x-1">
                        <CalendarDaysIcon className="h-4 w-4" />
                        <span>{formatDate(post.date)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <EyeIcon className="h-4 w-4" />
                        <span>Published</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="text-biblical-blue hover:underline font-medium flex items-center space-x-1"
                  >
                    <span>Read Full Study</span>
                    <BookOpenIcon className="h-4 w-4" />
                  </button>
                  <div className="flex items-center space-x-2">
                    {isAdminAuthenticated && (
                      <button
                        onClick={() => console.log('Edit post:', post.id)}
                        className="flex items-center space-x-1 text-gray-500 hover:text-biblical-blue transition-colors"
                      >
                        <PencilIcon className="h-4 w-4" />
                        <span className="text-sm">Edit</span>
                      </button>
                    )}
                    <div className="flex items-center space-x-1 text-gray-400">
                      <BookOpenIcon className="h-4 w-4" />
                      <span className="text-sm">Study Note</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
          {posts.filter(post => post.published).length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <BookOpenIcon className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-medium text-gray-600 mb-2">No Published Studies Yet</h3>
              <p className="text-gray-500 mb-4">
                Start sharing your daily Bible study insights with the community
              </p>
              {isAdminAuthenticated ? (
                <button
                  onClick={() => setShowNewPost(true)}
                  className="bg-biblical-blue text-white px-6 py-2 rounded-md hover:bg-biblical-purple transition-colors"
                >
                  Create Your First Study Post
                </button>
              ) : (
                <p className="text-gray-500">
                  New studies are shared regularly by the ministry team
                </p>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Study Stats */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Study Journey</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Studies</span>
                <span className="font-semibold text-biblical-blue">{posts.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Published</span>
                <span className="font-semibold text-grace-green">{posts.filter(p => p.published).length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">This Month</span>
                <span className="font-semibold text-prayer-gold">3</span>
              </div>
            </div>
          </div>

          {/* Study Tips */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Study Format Tips
            </h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="p-3 bg-biblical-blue bg-opacity-10 rounded-lg">
                <p className="font-medium mb-1">Scripture Focus</p>
                <p>Start with the passage and translation (NASB)</p>
              </div>
              <div className="p-3 bg-grace-green bg-opacity-10 rounded-lg">
                <p className="font-medium mb-1">Key Observations</p>
                <p>List 3-5 main points from the text</p>
              </div>
              <div className="p-3 bg-prayer-gold bg-opacity-10 rounded-lg">
                <p className="font-medium mb-1">Practical Application</p>
                <p>How does this apply to daily life?</p>
              </div>
            </div>
          </div>

          {/* Encouragement */}
          <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2 text-biblical-blue">
              Keep Studying
            </h3>
            <p className="text-sm text-gray-700">
              Your consistent study of God's Word encourages others and builds up the body of Christ. 
              Keep sharing what God is teaching you through His Word.
            </p>
            <p className="text-xs text-biblical-blue font-scripture mt-3">
              "Let the word of Christ richly dwell within you" - Colossians 3:16
            </p>
          </div>
        </div>
      </div>
      
      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={showAdminLogin}
        onClose={() => setShowAdminLogin(false)}
        onSuccess={() => setShowAdminLogin(false)}
      />
    </div>
  );
};

export default BlogPage;