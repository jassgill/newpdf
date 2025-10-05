import React, { useState, useEffect } from 'react';
import { Tool, PdfPage } from '../types';

interface PageManagerProps {
  tool: Tool;
  pages: PdfPage[];
  onPagesUpdate: (pages: PdfPage[]) => void;
  isLoading: boolean;
  selectedPageIds: Set<string>;
  setSelectedPageIds: (ids: Set<string>) => void;
}

// Context is now provided by ToolPage, but defined here for other components to import
export const ExtractOptionsContext = React.createContext({
  showExtractModal: false,
  setShowExtractModal: (show: boolean) => {},
  handleExtract: (mode: 'merge' | 'separate') => {},
  selectedPageCount: 0,
});

const PageManager: React.FC<PageManagerProps> = ({ tool, pages, onPagesUpdate, isLoading, selectedPageIds, setSelectedPageIds }) => {
  const [draggedPageId, setDraggedPageId] = useState<string | null>(null);

  const handlePageSelect = (pageId: string) => {
    const newSelectedIds = new Set(selectedPageIds);
    if (newSelectedIds.has(pageId)) {
      newSelectedIds.delete(pageId);
    } else {
      newSelectedIds.add(pageId);
    }
    setSelectedPageIds(newSelectedIds);
  };

  const handleRotate = (pageId: string) => {
    const newPages = pages.map(p => p.id === pageId ? { ...p, rotation: ((p.rotation + 90) % 360) as PdfPage['rotation'] } : p);
    onPagesUpdate(newPages);
  };

  const handleDelete = (pageId: string) => {
    const newPages = pages.filter(p => p.id !== pageId);
    onPagesUpdate(newPages);
    const newSelectedIds = new Set(selectedPageIds);
    newSelectedIds.delete(pageId);
    setSelectedPageIds(newSelectedIds);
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

    const newPages = pages.filter(p => p.id !== draggedId);
    const dropIndex = newPages.findIndex(p => p.id === droppedOnPageId);
    newPages.splice(dropIndex, 0, draggedItem);
    onPagesUpdate(newPages);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-600">Generating page previews...</p>
      </div>
    );
  }

  const isDraggable = ['merge-pdf', 'organize-pdf'].includes(tool.id);

  return (
    <div className="p-4 bg-gray-50 min-h-[400px]">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
        {pages.map(page => (
          <div
            key={page.id}
            draggable={isDraggable}
            onDragStart={isDraggable ? (e) => handleDragStart(e, page.id) : undefined}
            onDragOver={isDraggable ? handleDragOver : undefined}
            onDrop={isDraggable ? (e) => handleDrop(e, page.id) : undefined}
            className={`relative group aspect-[8.5/11] ${isDraggable ? 'cursor-grab' : 'cursor-pointer'} transition-all duration-200 ${draggedPageId === page.id ? 'opacity-30' : ''}`}
          >
            <div onClick={() => handlePageSelect(page.id)} className={`w-full h-full bg-white rounded-md shadow-md flex items-center justify-center overflow-hidden border-2 ${selectedPageIds.has(page.id) ? 'border-red-500' : 'border-transparent'}`}>
              <img src={page.thumbnailUrl} alt={`Page ${page.pageNumber}`} className="max-w-full max-h-full object-contain" style={{ transform: `rotate(${page.rotation}deg)` }}/>
            </div>
            
            <div className="absolute top-1 right-1 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <button title="Rotate" onClick={(e) => { e.stopPropagation(); handleRotate(page.id); }} className="w-6 h-6 bg-gray-800/70 text-white rounded-full flex items-center justify-center hover:bg-gray-900">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5m11 11v-5h-5"/></svg>
              </button>
              <button title="Delete" onClick={(e) => { e.stopPropagation(); handleDelete(page.id); }} className="w-6 h-6 bg-red-600/80 text-white rounded-full flex items-center justify-center hover:bg-red-700">&#x2715;</button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs text-center py-0.5 rounded-b-md">{page.pageNumber}</div>
              {selectedPageIds.has(page.id) && (
              <div className="absolute top-1 left-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center border-2 border-white pointer-events-none">
                <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageManager;