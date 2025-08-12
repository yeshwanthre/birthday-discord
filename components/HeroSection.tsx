
'use client';
import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function HeroSection() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      author: "Sarah Johnson",
      content: "Hey everyone! Just finished my CS project on machine learning. The Random Forest classifier hit 94% accuracy! 🚀",
      timestamp: "Today at 2:30 PM",
      avatar: "https://readdy.ai/api/search-image?query=professional%20female%20student%20portrait%20with%20friendly%20smile%2C%20clean%20background%2C%20modern%20lighting%2C%20university%20student%20appearance%2C%20discord%20style%20avatar&width=40&height=40&seq=avatar1&orientation=squarish",
      isOnline: true
    },
    {
      id: 2,
      author: "Michael Chen",
      content: "That's awesome Sarah! Could you share the code? I'm working on something similar for my data science class",
      timestamp: "Today at 2:32 PM",
      avatar: "https://readdy.ai/api/search-image?query=young%20male%20student%20portrait%20with%20glasses%2C%20friendly%20expression%2C%20clean%20background%2C%20academic%20appearance%2C%20discord%20style&width=40&height=40&seq=avatar2&orientation=squarish",
      isOnline: true
    },
    {
      id: 3,
      author: "Emma Rodriguez",
      content: "Anyone up for a study session tonight? Working on calculus problems and could use some help with derivatives 📚",
      timestamp: "Today at 2:35 PM",
      avatar: "https://readdy.ai/api/search-image?query=hispanic%20female%20student%20portrait%20with%20curly%20hair%2C%20bright%20smile%2C%20clean%20background%2C%20modern%20university%20setting%2C%20discord%20avatar%20style&width=40&height=40&seq=avatar3&orientation=squarish",
      isOnline: false
    },
    {
      id: 4,
      author: "Alex Kim",
      content: "Check out this cool physics simulation I made! Shows particle collision in real-time ⚛️",
      timestamp: "Today at 2:40 PM",
      avatar: "https://readdy.ai/api/search-image?query=asian%20male%20student%20portrait%20with%20modern%20hairstyle%2C%20confident%20expression%2C%20tech%20background%2C%20discord%20style%20profile&width=40&height=40&seq=avatar4&orientation=squarish",
      isOnline: true
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const chatRef = useRef(null);

const scrollToBottom = () => {
  if (messagesEndRef.current) {
    messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
  }
};

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    gsap.fromTo(chatRef.current, 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );
  }, []);

  const handleSendMessage = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        author: "You",
        content: newMessage,
        timestamp: "Today at " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        avatar: "https://readdy.ai/api/search-image?query=friendly%20student%20avatar%20portrait%2C%20clean%20background%2C%20modern%20appearance%2C%20positive%20expression%2C%20discord%20style&width=40&height=40&seq=avataruser&orientation=squarish",
        isOnline: true
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const emojis = ['😀', '😂', '❤️', '👍', '👏', '🔥', '💯', '🎉', '📚', '🚀'];

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Sidebar */}
      <div className="w-60 bg-gray-800 flex flex-col">
        {/* Server Header */}
        <div className="p-4 border-b border-gray-700">
          <h2 className="text-white font-bold text-lg">Kenai Server</h2>
          <p className="text-gray-400 text-sm">Employees: 50</p>
        </div>

        {/* Channels */}
        <div className="flex-1 p-3">
          <div className="mb-4">
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2">Text Channels</h3>
            <div className="space-y-1">
              {[
                { name: 'general', icon: 'ri-hashtag', active: true },
                { name: 'study-groups', icon: 'ri-hashtag', active: false },
                { name: 'homework-help', icon: 'ri-hashtag', active: false },
                { name: 'announcements', icon: 'ri-hashtag', active: false },
                { name: 'project-showcase', icon: 'ri-hashtag', active: false }
              ].map((channel) => (
                <button
                  key={channel.name}
                  className={`w-full flex items-center space-x-2 px-2 py-1 rounded text-left transition-colors ${
                    channel.active 
                      ? 'bg-gray-700 text-white' 
                      : 'text-gray-400 hover:text-gray-300 hover:bg-gray-700/50'
                  }`}
                >
                  <i className={channel.icon}></i>
                  <span className="text-sm">{channel.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2">Voice Channels</h3>
            <div className="space-y-1">
              {[
                { name: 'Study Room 1', icon: 'ri-volume-up-line', users: 3 },
                { name: 'Study Room 2', icon: 'ri-volume-up-line', users: 0 },
                { name: 'Group Projects', icon: 'ri-volume-up-line', users: 7 }
              ].map((channel) => (
                <button
                  key={channel.name}
                  className="w-full flex items-center justify-between px-2 py-1 rounded text-left text-gray-400 hover:text-gray-300 hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <i className={channel.icon}></i>
                    <span className="text-sm">{channel.name}</span>
                  </div>
                  {channel.users > 0 && (
                    <span className="text-xs bg-gray-600 px-1 rounded">{channel.users}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* User Panel */}
        <div className="p-3 bg-gray-800 border-t border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=friendly%20student%20avatar%20portrait%20with%20headphones%2C%20gaming%20setup%20background%2C%20discord%20style%20profile%20picture&width=32&height=32&seq=userprofile&orientation=squarish"
                alt="User"
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">You</p>
              <p className="text-gray-400 text-xs truncate">#1234</p>
            </div>
            <button className="p-1 text-gray-400 hover:text-white transition-colors">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-settings-3-line text-xs"></i>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Messages */}
        <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="flex items-start space-x-3 hover:bg-gray-800/30 px-2 py-1 rounded group">
              <div className="relative flex-shrink-0">
                <img
                  src={message.avatar}
                  alt={message.author}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-gray-900 ${message.isOnline ? 'bg-green-500' : 'bg-gray-500'}`}></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline space-x-2 mb-1">
                  <span className="text-white font-medium">{message.author}</span>
                  <span className="text-gray-400 text-xs">{message.timestamp}</span>
                </div>
                <p className="text-gray-300 leading-relaxed">{message.content}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-4 bg-gray-800">
          <form onSubmit={handleSendMessage} className="relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Message #general"
              className="w-full bg-gray-700 text-white placeholder-gray-400 px-4 py-3 pr-20 rounded-lg border-none focus:ring-1 focus:ring-indigo-500"
              maxLength={2000}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="p-1 text-gray-400 hover:text-white transition-colors"
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-emotion-line"></i>
                </div>
              </button>
              <button
                type="submit"
                className="p-1 text-gray-400 hover:text-white transition-colors"
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-send-plane-fill"></i>
                </div>
              </button>
            </div>

            {/* Emoji Picker */}
            {showEmojiPicker && (
              <div className="absolute bottom-full right-0 mb-2 bg-gray-700 rounded-lg p-3 shadow-lg">
                <div className="grid grid-cols-5 gap-2">
                  {emojis.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => {
                        setNewMessage(newMessage + emoji);
                        setShowEmojiPicker(false);
                      }}
                      className="text-lg hover:bg-gray-600 rounded p-1 transition-colors"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Online Members */}
      <div className="w-60 bg-gray-800 p-4">
        <h3 className="text-white font-semibold mb-4">Online — 4</h3>
        <div className="space-y-3">
          {messages.filter(m => m.isOnline).map((member) => (
            <div key={member.id} className="flex items-center space-x-3">
              <div className="relative">
                <img
                  src={member.avatar}
                  alt={member.author}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
              </div>
              <span className="text-gray-300 text-sm">{member.author}</span>
            </div>
          ))}
        </div>

        <h3 className="text-gray-400 font-semibold mt-6 mb-4">Offline — 1</h3>
        <div className="space-y-3">
          {messages.filter(m => !m.isOnline).map((member) => (
            <div key={member.id} className="flex items-center space-x-3 opacity-60">
              <div className="relative">
                <img
                  src={member.avatar}
                  alt={member.author}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-gray-500 rounded-full border-2 border-gray-800"></div>
              </div>
              <span className="text-gray-400 text-sm">{member.author}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}