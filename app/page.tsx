
'use client';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      <Header />
      <HeroSection />
    </div>
  );
}