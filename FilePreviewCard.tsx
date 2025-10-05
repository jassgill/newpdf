import React from 'react';
import { FilePreview } from '../types';

interface FilePreviewCardProps {
  preview: FilePreview;
  onRemove: (id: string) => void;
  onRotate: (id: string) => void;
}

const FilePreviewCard: React.FC<FilePreviewCardProps> = ({ preview, onRemove, onRotate }) => {
  const { file, thumbnailUrl, rotation } = preview;
  const sizeInMB = (file.size / 1024 / 1024).toFixed(2);
  const isPdf = file.type === 'application/pdf';
  const isImage = file.type.startsWith('image/');
  
  const getFileIcon = () => {
      if (file.type.includes('word')) return <svg className="h-16 w-16 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
      if (file.type.includes('presentation') || file.type.includes('powerpoint')) return <svg className="h-16 w-16 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 12.016c0 .883.315 1.7.945 2.344C17.575 15 18.25 15 19 15V9.049c-1.31.05-2.25.7-2.25 1.951V12.016zM3 4a1 1 0 011-1h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" /></svg>;
      if (file.type.includes('sheet') || file.type.includes('excel')) return <svg className="h-16 w-16 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>;
      return <svg className="h-16 w-16 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0011.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>;
  }

  return (
    <div className="relative group bg-gray-50 rounded-lg shadow-sm flex flex-col items-center justify-center text-center border border-gray-200 aspect-[4/3] overflow-hidden">
      {thumbnailUrl ? (
        <img 
          src={thumbnailUrl} 
          alt={file.name} 
          className="max-w-full max-h-full object-contain"
          style={{ transform: `rotate(${rotation}deg)` }}
        />
      ) : (
        getFileIcon()
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2 text-xs">
        <p className="truncate font-semibold">{file.name}</p>
        <p className="text-gray-300">{sizeInMB} MB</p>
      </div>

      <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        {(isPdf || isImage) && (
            <button title="Rotate" onClick={(e) => { e.stopPropagation(); onRotate(preview.id); }} className="w-8 h-8 bg-gray-800/80 text-white rounded-full flex items-center justify-center hover:bg-gray-900 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5m11 11v-5h-5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </button>
        )}
        <button title="Delete" onClick={(e) => { e.stopPropagation(); onRemove(preview.id); }} className="w-8 h-8 bg-red-600/90 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
    </div>
  );
};

export default FilePreviewCard;