import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpenIcon, HeartIcon, UserGroupIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: BookOpenIcon,
      title: 'Daily Bible Reading',
      description: 'Engage with Scripture through the New American Standard Bible (NASB) with guided reading plans and thoughtful reflection questions for theological depth.',
    },
    {
      icon: DocumentTextIcon,
      title: 'Personal Journaling',
      description: 'Record your spiritual insights and growth in a private space with optional community sharing.',
    },
    {
      icon: UserGroupIcon,
      title: 'Authentic Community',
      description: 'Connect with fellow believers in small groups for genuine spiritual friendship and encouragement.',
    },
    {
      icon: HeartIcon,
      title: 'Prayer Support',
      description: 'Share prayer requests with trusted community members and experience the power of united prayer.',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="biblical-gradient text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Bible Study Community Platform
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Combining personal discipleship with authentic community connection, grounded in biblical truth and sound doctrine. 
            Grow spiritually through personal Bible study while connecting with others on the same journey of faith in Jesus Christ.
          </p>
          
          {/* Gospel Presentation */}
          <div className="bg-white bg-opacity-20 rounded-lg p-6 mb-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Begin Your Relationship with Jesus</h2>
            <p className="text-lg mb-4">
              God loves you and desires a personal relationship with you. Though sin has separated us from God, 
              Jesus Christ died on the cross and rose from the dead to bridge that gap. Through faith in Him alone, 
              you can receive forgiveness and eternal life as a free gift.
            </p>
            <p className="font-scripture text-lg italic mb-4">
              "For by grace you have been saved through faith; and that not of yourselves, it is the gift of God; 
              not as a result of works, so that no one may boast." - Ephesians 2:8-9 (NASB)
            </p>
            <div className="flex justify-center">
              <Link
                to="/beliefs"
                className="bg-white text-biblical-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors mr-4"
              >
                Learn More About Salvation
              </Link>
            </div>
          </div>
          <div className="flex justify-center space-x-4">
            <Link
              to="/register"
              className="bg-white text-biblical-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Your Journey
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-biblical-blue transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Study Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">Latest Daily Study</h2>
              <p className="text-lg text-gray-600">
                Follow along with our daily Bible study insights and practical applications
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-800">
                  Daily Study: Romans 8:28-30 - God's Sovereign Purpose
                </h3>
                <span className="text-sm text-gray-500">January 15, 2024</span>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed">
                  Exploring God's sovereign purpose in all circumstances and how He works everything for our ultimate good. 
                  When facing trials, remember that God's sovereignty extends to all circumstances and His purpose is your 
                  sanctification, not just your comfort...
                </p>
              </div>
              
              <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-4 mb-6">
                <p className="font-scripture text-biblical-blue text-lg italic">
                  "And we know that God causes all things to work together for good to those who love God, 
                  to those who are called according to His purpose."
                </p>
                <p className="text-sm text-gray-600 mt-2">- Romans 8:28 (NASB)</p>
              </div>
              
              <div className="flex items-center justify-between">
                <Link
                  to="/blog"
                  className="bg-biblical-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-biblical-purple transition-colors"
                >
                  Read Full Study
                </Link>
                <Link
                  to="/blog"
                  className="text-biblical-blue hover:underline font-medium"
                >
                  View My Daily Blog →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Features Designed for Spiritual Growth
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-biblical-blue bg-opacity-10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-biblical-blue" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            Built on Biblical Foundation
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Our platform follows historic, evangelical interpretation of Scripture, emphasizing salvation by grace through faith alone, 
            biblical encouragement, and authentic spiritual growth. We believe in progress, not perfection, 
            and create safe spaces for honest spiritual struggles within the community of faith.
          </p>
          <blockquote className="text-xl italic text-biblical-blue font-scripture max-w-2xl mx-auto">
            "Iron sharpens iron, so one man sharpens another."
            <span className="block text-sm font-normal mt-2">- Proverbs 27:17 (NASB)</span>
          </blockquote>
        </div>
      </section>
    </div>
  );
};

export default HomePage;