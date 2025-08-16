import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, BookmarkIcon, PencilSquareIcon } from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolidIcon } from '@heroicons/react/24/solid';
import { bibleAPI } from '../services/api.ts';
import { BiblePassage } from '../types';

const BibleReadingPage: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [reflection, setReflection] = useState('');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [passage, setPassage] = useState<BiblePassage | null>(null);
  const [loading, setLoading] = useState(true);
  const [reflectionQuestions, setReflectionQuestions] = useState<string[]>([]);
  
  const today = new Date();
  const isToday = currentDate.toDateString() === today.toDateString();
  const isFuture = currentDate > today;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Fetch passage data when date changes
  useEffect(() => {
    const fetchPassage = async () => {
      setLoading(true);
      try {
        if (isToday) {
          const response = await bibleAPI.getTodaysPassage();
          setPassage(response.data);
        } else {
          const dateString = currentDate.toISOString().split('T')[0];
          const response = await bibleAPI.getPassageByDate(dateString);
          setPassage(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch passage:', error);
        // Fallback to sample NASB passage
        setPassage({
          reference: "Romans 8:28-30",
          text: "And we know that God causes all things to work together for good to those who love God, to those who are called according to His purpose. For those whom He foreknew, He also predestined to become conformed to the image of His Son, so that He would be the firstborn among many brethren; and these whom He predestined, He also called; and these whom He called, He also justified; and these whom He justified, He also glorified.",
          translation: "NASB",
          book: "Romans",
          chapter: 8,
          startVerse: 28,
          endVerse: 30
        } as BiblePassage);
      } finally {
        setLoading(false);
      }
    };

    fetchPassage();
  }, [currentDate, isToday]);

  // Generate reflection questions based on NASB passage
  useEffect(() => {
    const generateQuestions = async () => {
      if (passage?.text) {
        try {
          const response = await bibleAPI.generateReflectionQuestions(passage.text);
          setReflectionQuestions(response.data);
        } catch (error) {
          console.error('Failed to generate reflection questions:', error);
          // Fallback to default questions
          setReflectionQuestions([
            "How does this NASB passage speak to your current situation?",
            "What attribute of God's character is revealed in this text?",
            "How can you apply this biblical truth in your daily life?",
            "What encouragement do you find in these verses from God's Word?"
          ]);
        }
      }
    };

    generateQuestions();
  }, [passage]);

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
    setCurrentDate(newDate);
    setReflection(''); // Clear reflection when changing dates
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header with Navigation */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Daily Bible Reading</h1>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigateDate('prev')}
              className="p-2 text-gray-600 hover:text-biblical-blue transition-colors"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              onClick={goToToday}
              className={`px-3 py-1 rounded-md text-sm transition-colors ${
                isToday 
                  ? 'bg-biblical-blue text-white' 
                  : 'text-biblical-blue hover:bg-biblical-blue hover:bg-opacity-10'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => navigateDate('next')}
              disabled={isFuture}
              className={`p-2 transition-colors ${
                isFuture 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-600 hover:text-biblical-blue'
              }`}
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        <div className="text-center">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            {formatDate(currentDate)}
          </h2>
          {isFuture && (
            <p className="text-sm text-gray-500 italic">
              Take each day as it comes - no rush in your spiritual journey
            </p>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Bible Passage */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            {loading ? (
              <div className="animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4 w-1/3"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            ) : passage ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {passage.reference}
                  </h3>
                  <button
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className="text-gray-600 hover:text-prayer-gold transition-colors"
                  >
                    {isBookmarked ? (
                      <BookmarkSolidIcon className="h-6 w-6 text-prayer-gold" />
                    ) : (
                      <BookmarkIcon className="h-6 w-6" />
                    )}
                  </button>
                </div>
                
                <div className="verse-card">
                  <p className="font-scripture text-lg leading-relaxed text-gray-800 mb-4">
                    {passage.text}
                  </p>
                  <p className="text-sm text-gray-600 text-right">
                    - {passage.reference} (NASB)
                  </p>
                </div>
                
                {/* NASB Study Features */}
                {passage.nasbFeatures && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h4 className="text-sm font-semibold text-blue-800 mb-2">NASB Study Notes</h4>
                    <p className="text-sm text-blue-700">
                      Translation Philosophy: {passage.nasbFeatures.translationPhilosophy}
                    </p>
                    {passage.nasbFeatures.crossReferences && passage.nasbFeatures.crossReferences.length > 0 && (
                      <div className="mt-2">
                        <span className="text-sm font-medium text-blue-800">Cross References: </span>
                        <span className="text-sm text-blue-700">
                          {passage.nasbFeatures.crossReferences.map(ref => ref.reference).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">Unable to load passage for this date.</p>
              </div>
            )}
          </div>

          {/* Personal Reflection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <PencilSquareIcon className="h-6 w-6 text-grace-green mr-2" />
              <h3 className="text-xl font-semibold text-gray-800">Personal Reflection</h3>
            </div>
            
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Share your thoughts, prayers, or insights from today's reading. Remember, there's no right or wrong reflection - just be honest about where you are in your journey with God."
              className="reflection-input min-h-32 mb-4"
              rows={6}
            />
            
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                Your reflections are private unless you choose to share them
              </p>
              <div className="space-x-2">
                <button className="px-4 py-2 bg-grace-green text-white rounded-md hover:bg-green-600 transition-colors">
                  Save Reflection
                </button>
                <button className="px-4 py-2 border border-biblical-blue text-biblical-blue rounded-md hover:bg-biblical-blue hover:text-white transition-colors">
                  Share with Community
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Reflection Questions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Reflection Questions
            </h3>
            {loading ? (
              <div className="animate-pulse space-y-3">
                <div className="h-3 bg-gray-200 rounded"></div>
                <div className="h-3 bg-gray-200 rounded w-4/5"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-5/6"></div>
              </div>
            ) : (
              <div className="space-y-3">
                {reflectionQuestions.map((question, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-biblical-blue rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm text-gray-700">{question}</p>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-xs text-blue-700">
                <span className="font-medium">NASB Focus:</span> These questions are designed to help you explore 
                the precise theological and linguistic richness of the New American Standard Bible translation.
              </p>
            </div>
          </div>

          {/* Reading Progress */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Your Journey
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">This Week</span>
                  <span className="text-biblical-blue font-medium">5 of 7 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-biblical-blue h-2 rounded-full" style={{ width: '71%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">This Month</span>
                  <span className="text-grace-green font-medium">18 of 23 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-grace-green h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-grace-green bg-opacity-10 rounded-lg">
              <p className="text-sm text-gray-700">
                <span className="font-medium text-grace-green">Wonderful progress!</span> Remember, 
                consistency matters more than perfection. Every day you spend in God's Word is a gift.
              </p>
            </div>
          </div>

          {/* Reading Plan */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              Current Reading Plan
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Church Age Doctrine</span>
                <span className="text-xs text-gray-500">3 of 6 weeks</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-biblical-purple h-2 rounded-full" style={{ width: '50%' }}></div>
              </div>
              <p className="text-xs text-gray-600">
                Understanding the unique calling and position of the Church in God's program
              </p>
            </div>
            
            <div className="mt-4 p-3 bg-biblical-blue bg-opacity-10 rounded-lg">
              <h4 className="text-sm font-semibold text-biblical-blue mb-2">Biblical Focus</h4>
              <p className="text-xs text-gray-700">
                This study emphasizes careful biblical interpretation, rightly dividing the Word of Truth, 
                and understanding God's distinct programs for Israel and the Church.
              </p>
            </div>
            
            <div className="mt-3">
              <button className="text-xs text-biblical-blue hover:underline">
                View Other Reading Plans →
              </button>
            </div>
          </div>

          {/* Encouragement */}
          <div className="bg-biblical-blue bg-opacity-10 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2 text-biblical-blue">
              Today's Encouragement
            </h3>
            <p className="text-sm text-gray-700">
              God meets you exactly where you are today. Whether you've been consistent 
              or struggling, His grace is new every morning. Take this moment to simply 
              be present with Him.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BibleReadingPage;