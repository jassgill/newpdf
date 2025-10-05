import React, { useState, useEffect } from 'react';
import { Tool, ImagePage } from '../types';

interface ImageManagerProps {
  tool: Tool;
  files: File[];
}

const ImageManager: React.FC<ImageManagerProps> = ({ tool, files }) => {
  const [pages, setPages] = useState<ImagePage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [draggedPageId, setDraggedPageId] = useState<string | null>(null);

  useEffect(() => {
    const processImages = async () => {
      setIsLoading(true);
      const allPages: ImagePage[] = [];
      for (const [index, file] of files.entries()) {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        allPages.push({ id: `page-${index}`, file, dataUrl, rotation: 0 });
      }
      setPages(allPages);
      setIsLoading(false);
    };
    processImages();
  }, [files]);
  
  const handleRotate = (pageId: string) => {
    setPages(pages.map(p => p.id === pageId ? { ...p, rotation: ((p.rotation + 90) % 360) as ImagePage['rotation'] } : p));
  };

  const handleDelete = (pageId: string) => {
    setPages(pages.filter(p => p.id !== pageId));
  };
  
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, pageId: string) => {
    e.dataTransfer.setData('text/plain', pageId);
    setDraggedPageId(pageId);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>, droppedOnPageId: string) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData('text/plain');
    setDraggedPageId(null);
    if (!draggedId || draggedId === droppedOnPageId) return;
    
    const draggedItem = pages.find(p => p.id === draggedId);
    if (!draggedItem) return;

    const items = pages.filter(p => p.id !== draggedId);
    const dropIndex = items.findIndex(p => p.id === droppedOnPageId);
    items.splice(dropIndex, 0, draggedItem);
    setPages(items);
  };
  
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-600">Processing images...</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-50 min-h-[400px]">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
        {pages.map((page, index) => (
          <div
            key={page.id}
            draggable
            onDragStart={(e) => handleDragStart(e, page.id)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, page.id)}
            className={`relative group aspect-square cursor-grab transition-all duration-200 ${draggedPageId === page.id ? 'opacity-30' : ''}`}
          >
            <div className="w-full h-full bg-white rounded-md shadow-md flex items-center justify-center overflow-hidden">
              <img src={page.dataUrl} alt={`Page ${index + 1}`} className="max-w-full max-h-full object-contain" style={{ transform: `rotate(${page.rotation}deg)` }}/>
            </div>
            
            <div className="absolute top-1 right-1 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <button title="Rotate" onClick={() => handleRotate(page.id)} className="w-6 h-6 bg-gray-800/70 text-white rounded-full flex items-center justify-center hover:bg-gray-900">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5m11 11v-5h-5"/></svg>
              </button>
              <button title="Delete" onClick={() => handleDelete(page.id)} className="w-6 h-6 bg-red-600/80 text-white rounded-full flex items-center justify-center hover:bg-red-700">&#x2715;</button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs text-center py-0.5 rounded-b-md">{index + 1}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageManager;