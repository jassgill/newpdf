import React from 'react';
import { Tool, ToolCategory } from '../types';
import ToolCard from './ToolCard';

interface ToolGridProps {
  categories: ToolCategory[];
  onSelectTool: (tool: Tool) => void;
}

const ToolGrid: React.FC<ToolGridProps> = ({ categories, onSelectTool }) => {
  return (
    <div className="space-y-16">
      {categories.map((category) => (
        <section key={category.title} aria-labelledby={category.title.replace(/\s+/g, '-').toLowerCase()}>
          <h2 
            id={category.title.replace(/\s+/g, '-').toLowerCase()} 
            className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center"
          >
            {category.title}
          </h2>
          <div className="bg-white p-8 md:p-12 rounded-xl shadow-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {category.tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} onSelectTool={onSelectTool} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default ToolGrid;