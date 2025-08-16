import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpenIcon, HeartIcon, UserGroupIcon, ChatBubbleLeftEllipsisIcon, AcademicCapIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const Navigation: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', name: 'Dashboard', icon: BookOpenIcon },
    { path: '/bible-reading', name: 'Bible Reading', icon: BookOpenIcon },
    { path: '/blog', name: 'My Daily Blog', icon: DocumentTextIcon },
    { path: '/journal', name: 'Journal', icon: ChatBubbleLeftEllipsisIcon },
    { path: '/community', name: 'Community', icon: UserGroupIcon },
    { path: '/prayer', name: 'Prayer', icon: HeartIcon },
    { path: '/beliefs', name: 'Our Beliefs', icon: AcademicCapIcon },
  ];

  return (
    <nav className="biblical-gradient shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-white text-xl font-bold">
            Bible Study Community
          </Link>
          
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-white bg-opacity-20 text-white'
                      : 'text-white hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/login"
              className="text-white hover:text-gray-200 transition-colors"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-white text-biblical-blue px-4 py-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;