
'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const footer = footerRef.current;

      gsap.fromTo(footer, 
        { 
          opacity: 0,
          x: 50,
          y: 50 
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footer,
            start: "top 90%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  return (
    <footer 
      ref={footerRef}
      className="bg-gray-800 text-gray-300 py-8 border-t border-gray-700"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center items-center space-x-4 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
              <i className="ri-discord-fill text-white"></i>
            </div>
            <h2 className="text-2xl font-bold text-white font-[Pacifico]">Kenai</h2>
          </div>
          
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Your study community. Connect, share knowledge, and grow together.
          </p>

          <div className="flex justify-center space-x-6 mb-6">
            {[
              { name: 'Discord', icon: 'ri-discord-fill', href: '#' },
              { name: 'GitHub', icon: 'ri-github-fill', href: '#' },
              { name: 'Twitter', icon: 'ri-twitter-x-fill', href: '#' }
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="w-10 h-10 flex items-center justify-center bg-gray-700 rounded-full text-gray-400 hover:text-white hover:bg-indigo-600 transition-all duration-300 hover:scale-110"
                aria-label={social.name}
              >
                <i className={social.icon}></i>
              </a>
            ))}
          </div>

          <div className="border-t border-gray-700 pt-6">
            <p className="text-gray-500 text-sm">
              © 2024 Kenai. Made with ❤️ by our team, for our team.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}