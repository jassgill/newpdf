import React, { useState, useEffect, useRef } from 'react';
import { TOOL_CATEGORIES } from '../constants';
import { NavigationTarget } from '../types';

interface HeaderProps {
  onNavigate: (target: NavigationTarget) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const navLinks = [
    { id: 'merge-pdf', title: 'MERGE PDF' },
    { id: 'split-pdf', title: 'SPLIT PDF' },
    { id: 'compress-pdf', title: 'COMPRESS PDF' },
    { id: 'word-to-pdf', title: 'CONVERT PDF' },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMenuOpen || isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen, isMobileMenuOpen]);

  const handleNavigation = (target: NavigationTarget) => {
    onNavigate(target);
    setIsMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <header ref={headerRef} className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-[60px]">
          {/* Left Side */}
          <div className="flex items-center space-x-6">
            <button onClick={() => handleNavigation({ type: 'home' })} className="flex items-center space-x-2 cursor-pointer">
              <span className="text-2xl font-bold text-red-600">
                PDF Mantra
              </span>
            </button>
            <nav className="hidden lg:flex items-center space-x-6">
              {navLinks.map(link => (
                 <button key={link.id} onClick={() => handleNavigation({ type: 'tool', id: link.id })} className="text-gray-800 text-sm font-bold hover:text-red-600 transition-colors tracking-wider">{link.title}</button>
              ))}
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-800 text-sm font-bold hover:text-red-600 transition-colors tracking-wider flex items-center gap-2">
                 <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/></svg>
                ALL PDF TOOLS
              </button>
            </nav>
          </div>

          {/* Right Side */}
          <div className="flex items-center">
            <div className='hidden lg:flex items-center space-x-6'>
                <a href="#" title="Tasks" className="text-gray-600 hover:text-red-600 transition-colors p-2">
                    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
                    </svg>
                </a>
                <a href="#" title="Language" className="text-gray-600 hover:text-red-600 transition-colors p-2">
                    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5M3.75 15h16.5M12 2.25a15.36 15.36 0 0 1 4.125 15.375M12 2.25a15.36 15.36 0 0 0-4.125 15.375" />
                    </svg>
                </a>
                <a href="#" className="text-gray-800 text-sm font-bold hover:text-red-600 transition-colors tracking-wider">LOG IN</a>
                <a href="#" className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition-colors">Sign up</a>
            </div>
            {/* Hamburger Button */}
           <button 
            className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
           >
             {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
             ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
             )}
           </button>
           </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 absolute top-[60px] left-0 right-0 z-40 shadow-lg">
          <div className="px-4 py-6 flex flex-col space-y-2">
            {navLinks.map(link => (
              <button 
                key={link.id} 
                onClick={() => handleNavigation({ type: 'tool', id: link.id })} 
                className="text-left font-bold text-gray-700 hover:text-red-600 p-2 rounded-md hover:bg-gray-50 tracking-wider"
              >
                {link.title}
              </button>
            ))}
            <button 
              onClick={() => { setIsMenuOpen(true); setIsMobileMenuOpen(false); }} 
              className="flex items-center gap-2 text-left font-bold text-gray-700 hover:text-red-600 p-2 rounded-md hover:bg-gray-50 tracking-wider"
            >
              <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/></svg>
              ALL PDF TOOLS
            </button>
            <hr className="my-4"/>
            <div className="flex flex-col space-y-4 pt-2">
              <a href="#" className="text-gray-800 text-center text-sm font-bold hover:text-red-600 transition-colors tracking-wider py-2 rounded-lg border border-gray-300 hover:bg-gray-50">LOG IN</a>
              <a href="#" className="bg-red-600 text-white text-center px-5 py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition-colors">Sign up</a>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Mega Menu */}
      {isMenuOpen && (
        <div ref={menuRef} className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-200">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-8">
                    {TOOL_CATEGORIES.map(category => (
                        <div key={category.title}>
                            <h3 className="text-md font-bold text-gray-800 mb-4 uppercase tracking-wider">{category.title}</h3>
                            <ul className="space-y-2">
                                {category.tools.map(tool => (
                                    <li key={tool.id}>
                                        <button onClick={() => handleNavigation({ type: 'tool', id: tool.id })} className="flex items-center space-x-3 text-left w-full p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                            <span className={`${tool.color}`}>
                                              {React.cloneElement(tool.icon, { className: "w-8 h-8 flex-shrink-0" })}
                                            </span>
                                            <span className="text-gray-700 font-medium">{tool.title}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      )}
    </header>
  );
};

export default Header;