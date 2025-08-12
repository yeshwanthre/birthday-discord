
'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isOnline, setIsOnline] = useState(true);

  return (
    <header className="sticky top-0 z-50 bg-gray-800 border-b border-gray-700">
      <div className="flex items-center justify-between h-14 px-4">
        {/* Left - Server/Channel Info */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
            <i className="ri-hashtag text-white text-sm"></i>
          </div>
          <span className="text-white font-semibold">Kenai</span>
          <i className="ri-arrow-right-s-line text-gray-400"></i>
          <span className="text-gray-300"># general</span>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full bg-gray-900 text-white placeholder-gray-400 px-3 py-1.5 rounded text-sm border-none focus:ring-1 focus:ring-indigo-500"
            />
            <i className="ri-search-line absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
          </div>
        </div>

        {/* Right - User Info */}
        <div className="flex items-center space-x-3">
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-notification-3-line"></i>
            </div>
          </button>
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-settings-3-line"></i>
            </div>
          </button>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=friendly%20student%20avatar%20portrait%20with%20headphones%2C%20gaming%20setup%20background%2C%20discord%20style%20profile%20picture&width=32&height=32&seq=userprofile&orientation=squarish"
                alt="User"
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-gray-800 ${isOnline ? 'bg-green-500' : 'bg-gray-500'}`}></div>
            </div>
            <span className="text-white text-sm font-medium">You</span>
          </div>
        </div>
      </div>
    </header>
  );
}