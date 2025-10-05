import React from 'react';
import { Tool } from '../types';

interface ToolCardProps {
  tool: Tool;
  onSelectTool: (tool: Tool) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, onSelectTool }) => {
  const handleClick = () => {
    onSelectTool(tool);
  };

  return (
    <div
      onClick={handleClick}
      className="group bg-white rounded-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 cursor-pointer p-6 flex flex-col items-center text-center h-full border border-gray-100"
    >
      <div className={`mb-4 ${tool.color}`}>
        {React.cloneElement(tool.icon, { className: "h-16 w-16 transition-transform duration-300 group-hover:scale-110" })}
      </div>
      <h3 className="text-md font-semibold text-gray-900 mb-2">
        {tool.title}
      </h3>
      <p className="text-sm text-gray-500 flex-grow">
        {tool.description}
      </p>
    </div>
  );
};

export default ToolCard;