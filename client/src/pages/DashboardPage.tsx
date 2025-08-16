import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpenIcon, PencilSquareIcon, UserGroupIcon, HeartIcon, ChartBarIcon } from '@heroicons/react/24/outline';

const DashboardPage: React.FC = () => {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const quickActions = [
    {
      title: 'Today\'s Reading',
      description: 'Continue your daily NASB Bible study',
      icon: BookOpenIcon,
      link: '/bible-reading',
      color: 'bg-biblical-blue'
    },
    {
      title: 'Journal Entry',
      description: 'Reflect on your spiritual journey',
      icon: PencilSquareIcon,
      link: '/journal',
      color: 'bg-grace-green'
    },
    {
      title: 'Community',
      description: 'Connect with fellow believers',
      icon: UserGroupIcon,
      link: '/community',
      color: 'bg-biblical-purple'
    },
    {
      title: 'Prayer Requests',
      description: 'Share and pray together',
      icon: HeartIcon,
      link: '/prayer',
      color: 'bg-prayer-gold'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Good morning! Welcome to your spiritual journey.
        </h1>
        <p className="text-gray-600">{today}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <ChartBarIcon className="h-6 w-6 mr-2 text-biblical-blue" />
              Your Spiritual Growth
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-biblical-blue">7</div>
                <div className="text-sm text-gray-600">Days this week</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-grace-green">23</div>
                <div className="text-sm text-gray-600">Journal entries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-biblical-purple">5</div>
                <div className="text-sm text-gray-600">Community posts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-prayer-gold">12</div>
                <div className="text-sm text-gray-600">Prayer requests</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={index}
                    to={action.link}
                    className="block p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`${action.color} p-2 rounded-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{action.title}</h3>
                        <p className="text-sm text-gray-600">{action.description}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-3">Today's Truth</h3>
            <div className="verse-card">
              <p className="font-scripture text-gray-800 mb-2">
                "Trust in the LORD with all your heart and do not lean on your own understanding."
              </p>
              <p className="text-sm text-gray-600 mb-3">Proverbs 3:5 (NASB)</p>
              <div className="bg-biblical-blue bg-opacity-10 p-3 rounded-lg">
                <h4 className="text-sm font-semibold text-biblical-blue mb-1">Clear Biblical Teaching:</h4>
                <p className="text-xs text-gray-700">
                  God's wisdom is always superior to human reasoning. When we trust His Word completely, 
                  He directs our paths. This is not blind faith, but confident reliance on the proven character 
                  and promises of God revealed in Scripture.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-biblical-blue rounded-full"></div>
                <span className="text-sm text-gray-600">Completed Romans 8 reading</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-grace-green rounded-full"></div>
                <span className="text-sm text-gray-600">Added journal reflection</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-prayer-gold rounded-full"></div>
                <span className="text-sm text-gray-600">Shared prayer request</span>
              </div>
            </div>
          </div>

          <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2 text-biblical-blue">
              Your Identity in Christ
            </h3>
            <p className="text-sm text-gray-700">
              Remember who you are in Christ: chosen, beloved, forgiven, and being transformed. 
              Spiritual growth is God's work in you through His Word and Spirit. Be patient with yourself 
              and celebrate every step forward in your walk with the Savior.
            </p>
            <div className="mt-3 text-xs text-biblical-blue font-semibold">
              "Being confident of this, that he who began a good work in you will carry it on to completion 
              until the day of Christ Jesus." - Philippians 1:6
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;