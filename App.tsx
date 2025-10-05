import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ToolGrid from './components/ToolGrid';
import ToolPage from './components/ToolPage';
import AboutPage from './components/AboutPage';
import BlogPage from './components/BlogPage';
import PressPage from './components/PressPage';
import LegalPage from './components/LegalPage';
import { TOOL_CATEGORIES } from './constants';
import { Tool, PageView, NavigationTarget } from './types';

const App: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [activePage, setActivePage] = useState<PageView | null>(null);

  const allTools = TOOL_CATEGORIES.flatMap(category => category.tools);

  const handleNavigate = (target: NavigationTarget) => {
    window.scrollTo(0, 0); // Scroll to top on any navigation

    if (target.type === 'tool' && target.id) {
      const tool = allTools.find(t => t.id === target.id);
      if (tool) {
        setSelectedTool(tool);
        setActivePage(null);
      }
    } else if (target.type === 'home') {
      setSelectedTool(null);
      setActivePage(null);
    } else if (['about', 'blog', 'press', 'legal'].includes(target.type)) {
      setSelectedTool(null);
      setActivePage(target.type as PageView);
    }
  };

  const handleGoHome = () => handleNavigate({ type: 'home' });

  const renderContent = () => {
    if (selectedTool) {
      return <ToolPage tool={selectedTool} onGoHome={handleGoHome} />;
    }
    
    if (activePage) {
      switch (activePage) {
        case 'about': return <AboutPage />;
        case 'blog': return <BlogPage />;
        case 'press': return <PressPage />;
        case 'legal': return <LegalPage />;
        default: break;
      }
    }

    // Default to homepage
    return (
      <>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Every tool you need to work with PDFs in one place
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Every tool you need to use PDFs, at your fingertips. All are 100% free and easy to use. Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.
          </p>
        </div>
        <ToolGrid categories={TOOL_CATEGORIES} onSelectTool={(tool) => handleNavigate({ type: 'tool', id: tool.id })} />
      </>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5fa] text-gray-800">
      <Header onNavigate={handleNavigate} />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
        {renderContent()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;