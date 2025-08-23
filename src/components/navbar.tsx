"use client";
import Link from "next/link";

export function NavBar() {
  // 平滑滚动到指定区域
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-text hover:text-brand transition-colors">
              Wordly
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('popular-games')}
              className="text-text hover:text-brand transition-colors font-medium"
            >
              Games
            </button>
            <button 
              onClick={() => scrollToSection('how-to-play')}
              className="text-text hover:text-brand transition-colors font-medium"
            >
              How to Play
            </button>
            <button 
              onClick={() => scrollToSection('faq')}
              className="text-text hover:text-brand transition-colors font-medium"
            >
              FAQ
            </button>
            <button 
              onClick={() => scrollToSection('hero')}
              className="bg-brand text-brand-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Play Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
