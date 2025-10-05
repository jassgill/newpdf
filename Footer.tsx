import React from 'react';
import { TOOL_CATEGORIES } from '../constants';
import { NavigationTarget } from '../types';

interface FooterProps {
  onNavigate: (target: NavigationTarget) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {

  const handleLinkClick = (link: string) => {
    const pageMap: { [key: string]: NavigationTarget } = {
      'Home': { type: 'home' },
      'About': { type: 'about' },
      'Blog': { type: 'blog' },
      'Press': { type: 'press' },
      'Legal & Privacy': { type: 'legal' },
      'Merge PDF': { type: 'tool', id: 'merge-pdf' },
      'Split PDF': { type: 'tool', id: 'split-pdf' },
      'Compress PDF': { type: 'tool', id: 'compress-pdf' },
      'PDF to WORD': { type: 'tool', id: 'pdf-to-word' },
      'Edit PDF': { type: 'tool', id: 'edit-pdf' },
    };

    const target = pageMap[link];
    if (target) {
      onNavigate(target);
    } else {
      // Default for unknown links like 'Features', 'Pricing', etc. to go home
      onNavigate({ type: 'home' }); 
    }
  };

  const footerLinks = {
    'PDF Mantra': ['Home', 'Features', 'Pricing', 'Tools', 'FAQ'],
    'Solutions': ['Business', 'Education', 'Developers', 'API'],
    'Company': ['About', 'Blog', 'Press', 'Legal & Privacy'],
    'Tools': ['Merge PDF', 'Split PDF', 'Compress PDF', 'PDF to WORD', 'Edit PDF'],
  };

  const renderLinks = (links: string[]) => {
    return links.map(link => (
      <li key={link} className="mb-2">
        <button onClick={() => handleLinkClick(link)} className="text-gray-400 hover:text-white transition-colors text-left">
          {link}
        </button>
      </li>
    ));
  }

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <h5 className="font-bold text-lg mb-4">PDF Mantra</h5>
            <ul>
              {renderLinks(footerLinks['PDF Mantra'])}
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-lg mb-4">Solutions</h5>
            <ul>
               {renderLinks(footerLinks['Solutions'])}
            </ul>
          </div>
           <div>
            <h5 className="font-bold text-lg mb-4">Company</h5>
            <ul>
               {renderLinks(footerLinks['Company'])}
            </ul>
          </div>
           <div>
            <h5 className="font-bold text-lg mb-4">Tools</h5>
            <ul>
               {renderLinks(footerLinks['Tools'])}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">&copy; {new Date().getFullYear()} PDF Mantra - Your PDF Editor</p>
          <div className="flex space-x-4">
             <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98-3.56-.18-6.73-1.89-8.84-4.48-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.58-.7-.02-1.37-.22-1.95-.55v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"></path></svg>
             </a>
             <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5.52 4.5 10.02 10 10.02 5.52 0 10-4.5 10-10.02C22 6.53 17.52 2.04 12 2.04zM13.6 19.14v-6.93h2.34l.35-2.72h-2.69v-1.73c0-.79.22-1.32 1.34-1.32h1.43v-2.43c-.25-.03-.89-.09-2.07-.09-2.05 0-3.46 1.25-3.46 3.55v2.01H9.1v2.72h2.04v6.93h2.46z"></path></svg>
             </a>
             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path></svg>
             </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;