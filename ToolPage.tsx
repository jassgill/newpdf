import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Tool, FilePreview, CompressionLevel, PdfToJpgMode, PdfPage, GeneratedImagePreview } from '../types';
import PdfEditor from './PdfEditor';
import PageManager, { ExtractOptionsContext } from './PageManager';
import ImageManager from './ImageManager';
import RightPanel from './RightPanel';
import FilePreviewCard from './FilePreviewCard';
import HtmlToPdfConverter from './HtmlToPdfConverter';

declare const pdfjsLib: any;

interface ToolPageProps {
  tool: Tool;
  onGoHome: () => void;
}

const ToolPage: React.FC<ToolPageProps> = ({ tool, onGoHome }) => {
  const [filePreviews, setFilePreviews] = useState<FilePreview[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  // State for specific tool options
  const [compressionLevel, setCompressionLevel] = useState<CompressionLevel>('recommended');
  const [useOcr, setUseOcr] = useState(false);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [htmlUrl, setHtmlUrl] = useState('');
  const [pdfToJpgMode, setPdfToJpgMode] = useState<PdfToJpgMode>('page-to-jpg');
  const [downloadInfo, setDownloadInfo] = useState({ filename: '', message: '', fileCount: 0 });

  // State for PDF page management
  const [pdfPages, setPdfPages] = useState<PdfPage[]>([]);
  const [isGeneratingPages, setIsGeneratingPages] = useState(false);
  const [generatedJpgs, setGeneratedJpgs] = useState<GeneratedImagePreview[]>([]);
  
  // State lifted from PageManager for context
  const [selectedPageIds, setSelectedPageIds] = useState<Set<string>>(new Set());
  const [showExtractModal, setShowExtractModal] = useState(false);
  
  const processingTimeoutRef = useRef<NodeJS.Timeout | null>(null);


  const resetState = useCallback(() => {
    setFilePreviews([]);
    setIsProcessing(false);
    setIsDone(false);
    setOriginalSize(0);
    setHtmlUrl('');
    setUseOcr(false);
    setPdfToJpgMode('page-to-jpg');
    setDownloadInfo({ filename: '', message: '', fileCount: 0 });
    setPdfPages([]);
    setIsGeneratingPages(false);
    setGeneratedJpgs([]);
    setSelectedPageIds(new Set());
    setShowExtractModal(false);
  }, []);

  const generateThumbnail = async (file: File): Promise<string | undefined> => {
    if (file.type.startsWith('image/')) {
       return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
       });
    }

    if (file.type !== 'application/pdf' || typeof pdfjsLib === 'undefined') {
      return undefined;
    }
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 0.2 });
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      if (context) {
        await page.render({ canvasContext: context, viewport }).promise;
        return canvas.toDataURL('image/jpeg', 0.8);
      }
    } catch (error) {
      console.error('Failed to generate thumbnail:', error);
    }
    return undefined;
  };
  
  const handleFileChange = async (selectedFiles: FileList | null) => {
    if (selectedFiles) {
      const newFiles = Array.from(selectedFiles);
      const newPreviews: FilePreview[] = await Promise.all(
        newFiles.map(async (file, index) => ({
          id: `${file.name}-${Date.now()}-${index}`,
          file,
          rotation: 0,
          thumbnailUrl: await generateThumbnail(file),
        }))
      );
      setFilePreviews(prev => [...prev, ...newPreviews]);
      setIsDone(false);
    }
  };

  const handleRemoveFile = (id: string) => {
    setFilePreviews(prev => prev.filter(p => p.id !== id));
  };

  const handleRotateFile = (id: string) => {
    setFilePreviews(previews => previews.map(p => 
        p.id === id ? { ...p, rotation: ((p.rotation + 90) % 360) as FilePreview['rotation'] } : p
    ));
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files);
    }
  };
  
  const pageManagerToolIds = ['merge-pdf', 'split-pdf', 'remove-pages', 'extract-pages', 'organize-pdf', 'rotate-pdf', 'pdf-to-jpg'];

  useEffect(() => {
    const generateAllPdfPages = async () => {
        if (!pageManagerToolIds.includes(tool.id) || filePreviews.length === 0) {
            setPdfPages([]);
            return;
        }
        
        setIsGeneratingPages(true);
        const allPages: PdfPage[] = [];
        let pageCounter = 0;

        for (const preview of filePreviews) {
            const file = preview.file;
            try {
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const viewport = page.getViewport({ scale: 0.5 }); 
                    const canvas = document.createElement('canvas');
                    const context = canvas.getContext('2d');
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;

                    if (context) {
                        await page.render({ canvasContext: context, viewport }).promise;
                        const thumbnailUrl = canvas.toDataURL('image/jpeg', 0.9);
                        allPages.push({ id: `page-${pageCounter++}`, file, pageNumber: i, thumbnailUrl, rotation: 0 });
                    }
                }
            } catch (error) {
                console.error('Failed to process PDF file:', file.name, error);
            }
        }
        setPdfPages(allPages);
        setSelectedPageIds(new Set());
        setIsGeneratingPages(false);
    };

    generateAllPdfPages();
  }, [filePreviews, tool.id]);

  const handleExtract = (mode: 'merge' | 'separate') => {
    console.log(`Extracting pages with mode: ${mode}, selected: ${selectedPageIds.size}`); // Simulation
    setShowExtractModal(false);
    handleProcess({ selectedPageCount: selectedPageIds.size });
  };
  
  const handleCancelProcessing = () => {
    setIsProcessing(false);
    if (processingTimeoutRef.current) {
        clearTimeout(processingTimeoutRef.current);
        processingTimeoutRef.current = null;
    }
  };

  const handleProcess = (context?: { selectedPageCount?: number }) => {
    if (tool.id === 'compress-pdf') {
      const totalSize = filePreviews.reduce((acc, p) => acc + p.file.size, 0);
      setOriginalSize(totalSize);
    }
    setIsProcessing(true);
    
    processingTimeoutRef.current = setTimeout(() => {
      const originalFile = filePreviews.length > 0 ? filePreviews[0].file : null;
      let filename = 'download';
      let message = 'Your file is ready!';
      let fileCount = 1;
      const baseName = originalFile?.name.replace(/\.[^/.]+$/, "") ?? 'document';

      // Special handling for PDF to JPG preview
      if (tool.id === 'pdf-to-jpg' && pdfToJpgMode === 'page-to-jpg') {
        const selectedPages = pdfPages.filter(p => selectedPageIds.has(p.id));
        const generated: GeneratedImagePreview[] = selectedPages.map((p) => ({
            id: p.id,
            url: p.thumbnailUrl, // Reuse thumbnail for preview
            filename: selectedPages.length > 1 ? `${baseName}_page_${p.pageNumber}.jpg` : `${baseName}.jpg`,
        }));
        setGeneratedJpgs(generated);
      }

      switch (tool.id) {
        // Convert from PDF
        case 'pdf-to-jpg': 
          if (pdfToJpgMode === 'page-to-jpg') {
              const count = context?.selectedPageCount || 0;
              fileCount = count > 0 ? count : 0;
              filename = `${baseName}.jpg`; // Base name for multi-download
              message = `${fileCount} JPG image${fileCount !== 1 ? 's have' : ' has'} been created!`;
          } else { // extract-images
              fileCount = 1;
              filename = `${baseName}_images.zip`;
              message = 'Your JPG images have been extracted into a ZIP file!';
          }
          break;
        case 'pdf-to-word':
          filename = `${baseName}.docx`;
          message = 'Your Word document has been created!';
          break;
        case 'pdf-to-powerpoint':
          filename = `${baseName}.pptx`;
          message = 'Your PowerPoint presentation has been created!';
          break;
        case 'pdf-to-excel':
          filename = `${baseName}.xlsx`;
          message = 'Your Excel spreadsheet has been created!';
          break;
        case 'pdf-to-pdfa':
          filename = `${baseName}-a.pdf`;
          message = 'Your PDF/A file has been created!';
          break;
        
        // Convert to PDF
        case 'jpg-to-pdf':
        case 'scan-to-pdf':
        case 'word-to-pdf':
        case 'powerpoint-to-pdf':
        case 'excel-to-pdf':
          const inputBaseName = filePreviews.length > 0 ? filePreviews[0].file.name.replace(/\.[^/.]+$/, "") : 'document';
          filename = `${inputBaseName}.pdf`;
          message = 'Your PDF file has been created!';
          break;
        case 'html-to-pdf':
          filename = `converted_page.pdf`;
          message = 'Your PDF file has been created!';
          break;
        
        // Other tools that produce a PDF
        default:
          filename = `processed-${originalFile?.name ?? 'file.pdf'}`;
          message = 'Your file has been processed successfully!';
      }
      setDownloadInfo({ filename, message, fileCount });
      
      setIsProcessing(false);
      setIsDone(true);
      processingTimeoutRef.current = null;
    }, 2500);
  };
  
  const handleDownload = () => {
    const mimeTypes: { [key: string]: string } = {
        'zip': 'application/zip',
        'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'pdf': 'application/pdf',
        'jpg': 'image/jpeg',
    };

    if (tool.id === 'pdf-to-jpg' && pdfToJpgMode === 'page-to-jpg' && downloadInfo.fileCount > 0) {
        const baseName = downloadInfo.filename.replace(/\.jpg$/, "");
        for (let i = 0; i < downloadInfo.fileCount; i++) {
            const filename = downloadInfo.fileCount > 1 ? `${baseName}_page_${i + 1}.jpg` : `${baseName}.jpg`;
            const dummyContent = `This is a simulated JPG file for page ${i + 1}.`;
            const blob = new Blob([dummyContent], { type: 'image/jpeg' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }
        return;
    }
    
    const extension = downloadInfo.filename.split('.').pop() || '';
    const mimeType = mimeTypes[extension] || 'application/octet-stream';
    
    const dummyContent = `This is a simulated file for tool: ${tool.title}.`;
    const blob = new Blob([dummyContent], { type: mimeType });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = downloadInfo.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    resetState();
    return () => {
        if (processingTimeoutRef.current) {
            clearTimeout(processingTimeoutRef.current);
        }
    }
  }, [tool, resetState]);

  const files = filePreviews.map(p => p.file);
  const editableToolIds = ['edit-pdf', 'sign-pdf', 'add-watermark', 'crop-pdf', 'redact-pdf'];
  const imageManagerToolIds = ['jpg-to-pdf', 'scan-to-pdf'];
  const simpleConversionIds = ['word-to-pdf', 'powerpoint-to-pdf', 'excel-to-pdf', 'pdf-to-pdfa'];
  const ocrConversionIds = ['pdf-to-word', 'pdf-to-powerpoint', 'pdf-to-excel'];

  const getAcceptedFileTypes = () => {
    if (imageManagerToolIds.includes(tool.id)) return 'image/jpeg, image/png';
    if (tool.id === 'word-to-pdf') return '.doc, .docx, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    if (tool.id === 'powerpoint-to-pdf') return '.ppt, .pptx, application/vnd.ms-powerpoint, application/vnd.openxmlformats-officedocument.presentationml.presentation';
    if (tool.id === 'excel-to-pdf') return '.xls, .xlsx, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    return 'application/pdf';
  };
  const fileTypeName = imageManagerToolIds.includes(tool.id) ? 'image' : 'PDF';

  const renderInitialState = () => (
    <div
      className={`relative flex flex-col items-center justify-center p-8 text-center transition-colors duration-300 min-h-[400px] border-2 border-dashed rounded-xl ${isDragging ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
      onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
    >
      <input id="file-upload" type="file" multiple accept={getAcceptedFileTypes()} className="hidden" onChange={(e) => handleFileChange(e.target.files)} />
      <label htmlFor="file-upload" className="bg-red-500 text-white px-12 py-4 rounded-lg font-bold text-xl hover:bg-red-600 transition-colors z-10 cursor-pointer shadow-lg">
        Select {fileTypeName.toUpperCase()} files
      </label>
      <p className="mt-4 text-gray-500">or drop {fileTypeName}s here</p>
    </div>
  );

  const renderFilePreviews = () => (
    <div className="space-y-6 p-4 min-h-[400px] flex flex-col">
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filePreviews.map((preview) => (
          <FilePreviewCard key={preview.id} preview={preview} onRemove={handleRemoveFile} onRotate={handleRotateFile}/>
        ))}
       </div>
      <div className="flex-grow flex items-center justify-center">
        <label htmlFor="file-upload-more" className="bg-gray-200 text-gray-700 w-16 h-16 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          <input id="file-upload-more" type="file" multiple accept={getAcceptedFileTypes()} className="hidden" onChange={(e) => handleFileChange(e.target.files)} />
        </label>
      </div>
    </div>
  );

  const renderContent = () => {
    if (isProcessing) return (
        <div className="flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-lg text-gray-600">Processing...</p>
            <div className="mt-8 flex space-x-4">
                <button onClick={handleCancelProcessing} className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors">
                    Back
                </button>
                <button onClick={onGoHome} className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors">
                    Home
                </button>
            </div>
        </div>
    );
    if (isDone) {
      if (tool.id === 'pdf-to-jpg' && generatedJpgs.length > 0) {
        return (
            <div className="text-center p-4 min-h-[400px] flex flex-col justify-center items-center">
                <h3 className="text-3xl font-bold text-gray-800 mb-6">{downloadInfo.message}</h3>
                <div className="w-full max-h-96 overflow-y-auto bg-gray-100 p-4 rounded-lg grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 mb-6">
                    {generatedJpgs.map(jpg => (
                        <div key={jpg.id} className="relative aspect-[8.5/11]">
                            <img src={jpg.url} alt={jpg.filename} className="w-full h-full object-contain bg-white rounded shadow-md"/>
                            <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs text-center py-0.5 rounded-b-md truncate px-1" title={jpg.filename}>
                                {jpg.filename.split('_').pop()}
                            </div>
                        </div>
                    ))}
                </div>
                <button onClick={handleDownload} className="bg-red-500 text-white px-12 py-4 rounded-lg font-bold text-xl hover:bg-red-600 transition-colors shadow-lg">Download JPG(s)</button>
                <button onClick={resetState} className="mt-6 text-gray-600 hover:text-red-500 font-semibold">Start over</button>
            </div>
        );
      }
      return (
        <div className="text-center p-8 min-h-[400px] flex flex-col justify-center items-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">{downloadInfo.message}</h3>
           {tool.id === 'compress-pdf' && originalSize > 0 && (
            <p className="text-gray-600 mb-6 text-lg">
              Original size: {(originalSize / 1024 / 1024).toFixed(2)}MB. New size: ~{((originalSize * (compressionLevel === 'extreme' ? 0.4 : compressionLevel === 'recommended' ? 0.6 : 0.85)) / 1024 / 1024).toFixed(2)}MB.
              <br />
              <span className="text-sm italic text-gray-500">(This is a simulation. The downloaded file is the original.)</span>
            </p>
          )}
          <button onClick={handleDownload} className="bg-red-500 text-white px-12 py-4 rounded-lg font-bold text-xl hover:bg-red-600 transition-colors shadow-lg">Download</button>
          <button onClick={resetState} className="mt-6 text-gray-600 hover:text-red-500 font-semibold">Start over</button>
        </div>
      );
    }
    if (filePreviews.length > 0) {
      if (pageManagerToolIds.includes(tool.id)) return <PageManager tool={tool} pages={pdfPages} onPagesUpdate={setPdfPages} isLoading={isGeneratingPages} selectedPageIds={selectedPageIds} setSelectedPageIds={setSelectedPageIds} />;
      if (imageManagerToolIds.includes(tool.id)) return <ImageManager tool={tool} files={files} />;
      if (editableToolIds.includes(tool.id)) return <PdfEditor tool={tool} file={files[0]} />;
      return renderFilePreviews();
    }
    if (tool.id === 'html-to-pdf') return <HtmlToPdfConverter url={htmlUrl} setUrl={setHtmlUrl} />;
    return renderInitialState();
  };

  const showRightPanel = filePreviews.length > 0 || tool.id === 'html-to-pdf';

  return (
    <ExtractOptionsContext.Provider value={{ showExtractModal, setShowExtractModal, handleExtract, selectedPageCount: selectedPageIds.size }}>
      <div>
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{tool.title}</h1>
          <p className="text-md md:text-lg text-gray-600 max-w-3xl mx-auto">{tool.description}</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8 bg-white rounded-xl shadow-lg mb-8 lg:mb-0">
            {renderContent()}
          </div>

          <div className="lg:col-span-4">
            {showRightPanel && (
              <RightPanel
                tool={tool}
                onProcess={handleProcess}
                isProcessing={isProcessing}
                hasFiles={filePreviews.length > 0}
                options={{ compressionLevel, useOcr, htmlUrl, pdfToJpgMode }}
                setOptions={{ setCompressionLevel, setUseOcr, setPdfToJpgMode }}
              />
            )}
          </div>
        </div>
      </div>
    </ExtractOptionsContext.Provider>
  );
};

export default ToolPage;