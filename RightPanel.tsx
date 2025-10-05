import React, { useContext } from 'react';
import { Tool, CompressionLevel, PdfToJpgMode } from '../types';
import { ExtractOptionsContext } from './PageManager';

interface RightPanelProps {
  tool: Tool;
  onProcess: (context?: { selectedPageCount?: number }) => void;
  isProcessing: boolean;
  hasFiles: boolean;
  options: {
    compressionLevel?: CompressionLevel;
    useOcr?: boolean;
    htmlUrl?: string;
    pdfToJpgMode?: PdfToJpgMode;
  };
  setOptions: {
    setCompressionLevel?: (level: CompressionLevel) => void;
    setUseOcr?: (useOcr: boolean) => void;
    setPdfToJpgMode?: (mode: PdfToJpgMode) => void;
  };
}

const RightPanel: React.FC<RightPanelProps> = ({ tool, onProcess, isProcessing, hasFiles, options, setOptions }) => {
  const pageManagerContext = useContext(ExtractOptionsContext);
  const pageManagerToolIds = ['merge-pdf', 'split-pdf', 'remove-pages', 'extract-pages', 'organize-pdf', 'rotate-pdf', 'pdf-to-jpg'];

  const getButtonText = () => {
    switch (tool.id) {
      case 'compress-pdf': return 'Compress PDF';
      case 'merge-pdf': return 'Merge PDF';
      case 'split-pdf': return 'Split PDF';
      case 'remove-pages': return 'Remove pages';
      case 'extract-pages': return 'Extract pages';
      case 'organize-pdf': return 'Organize';
      case 'rotate-pdf': return 'Rotate PDF';
      case 'jpg-to-pdf': return 'Convert to PDF';
      case 'scan-to-pdf': return 'Convert to PDF';
      case 'html-to-pdf': return 'Convert to PDF';
      case 'pdf-to-jpg': return 'Convert to JPG';
      case 'edit-pdf': return 'Save Changes';
      default:
        const titleParts = tool.title.split(' ');
        if (titleParts.length > 1 && titleParts[1].toLowerCase() === 'to') {
            return `Convert to ${titleParts[2]}`;
        }
        return tool.title;
    }
  };

  const handleActionClick = () => {
    if (tool.id === 'extract-pages') {
      if (pageManagerContext.selectedPageCount > 0) {
        pageManagerContext.setShowExtractModal(true);
      } else {
        alert('Please select pages to extract.');
      }
    } else {
      const context = pageManagerToolIds.includes(tool.id) ? { selectedPageCount: pageManagerContext.selectedPageCount } : undefined;
      onProcess(context);
    }
  };

  const renderOptions = () => {
    switch (tool.id) {
      case 'compress-pdf':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold text-md text-gray-800 uppercase tracking-wide">Compression level</h3>
            {(['high', 'recommended', 'extreme'] as CompressionLevel[]).map(level => (
              <label key={level} className={`flex items-center space-x-3 p-4 bg-white rounded-lg border-2 cursor-pointer transition-colors ${options.compressionLevel === level ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-red-300'}`}>
                <input
                  type="radio"
                  name="compression"
                  checked={options.compressionLevel === level}
                  onChange={() => setOptions.setCompressionLevel?.(level)}
                  className="form-radio h-5 w-5 text-red-500 focus:ring-red-500"
                />
                <div>
                    <span className="font-bold text-gray-800 capitalize">{level} Quality</span>
                    <p className="text-sm text-gray-500">
                        {level === 'high' && 'Less compression, high quality.'}
                        {level === 'recommended' && 'Good quality, good compression.'}
                        {level === 'extreme' && 'High compression, less quality.'}
                    </p>
                </div>
              </label>
            ))}
          </div>
        );
      case 'pdf-to-jpg':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold text-md text-gray-800 uppercase tracking-wide">JPG Conversion options</h3>
            {(['page-to-jpg', 'extract-images'] as PdfToJpgMode[]).map(mode => (
              <label key={mode} className={`flex items-center space-x-3 p-4 bg-white rounded-lg border-2 cursor-pointer transition-colors ${options.pdfToJpgMode === mode ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-red-300'}`}>
                <input
                  type="radio"
                  name="jpg-conversion"
                  checked={options.pdfToJpgMode === mode}
                  onChange={() => setOptions.setPdfToJpgMode?.(mode)}
                  className="form-radio h-5 w-5 text-red-500 focus:ring-red-500"
                />
                <div>
                    <span className="font-bold text-gray-800 capitalize">{mode.replace(/-/g, ' ')}</span>
                    <p className="text-sm text-gray-500">
                        {mode === 'page-to-jpg' && 'Convert each selected PDF page into a JPG.'}
                        {mode === 'extract-images' && 'Extract all embedded images from the PDF.'}
                    </p>
                </div>
              </label>
            ))}
          </div>
        );
      case 'pdf-to-word':
      case 'pdf-to-powerpoint':
      case 'pdf-to-excel':
        return (
          <div className="space-y-3">
            <h3 className="font-semibold text-md text-gray-800 uppercase tracking-wide">Conversion options</h3>
            <label className={`flex items-center space-x-3 p-4 bg-white rounded-lg border-2 cursor-pointer transition-colors ${options.useOcr ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-red-300'}`}>
              <input
                type="checkbox"
                checked={options.useOcr}
                onChange={(e) => setOptions.setUseOcr?.(e.target.checked)}
                className="form-checkbox h-5 w-5 text-red-500 rounded focus:ring-red-500"
              />
              <div>
                <span className="font-bold text-gray-800">Use OCR</span>
                <p className="text-sm text-gray-500">Convert scanned pages to editable text.</p>
              </div>
            </label>
          </div>
        );
      default:
        return <div className="text-center"><h3 className="font-semibold text-lg text-gray-800">{tool.title}</h3></div>;
    }
  };

  return (
    <div className="lg:sticky lg:top-24 bg-gray-50 rounded-xl shadow-lg border border-gray-200">
      <div className="p-6 h-full flex flex-col">
        <div className="flex-grow">
            {renderOptions()}
        </div>
        <button
          onClick={handleActionClick}
          disabled={isProcessing || !hasFiles && tool.id !== 'html-to-pdf' || (tool.id === 'html-to-pdf' && !options.htmlUrl)}
          className="w-full mt-6 bg-red-500 text-white px-8 py-4 rounded-lg font-bold text-lg uppercase hover:bg-red-600 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:scale-105"
        >
          {isProcessing ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
          ) : getButtonText()}
        </button>
      </div>
    </div>
  );
};

export default RightPanel;