import React from 'react';

interface HtmlToPdfConverterProps {
  url: string;
  setUrl: (url: string) => void;
}

const HtmlToPdfConverter: React.FC<HtmlToPdfConverterProps> = ({ url, setUrl }) => {
  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-[400px]">
      <div className="w-full max-w-xl text-center">
        <svg className="mx-auto h-20 w-20 text-gray-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Enter URL of the web page to convert</h3>
        <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full p-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 text-center text-lg"
        />
      </div>
    </div>
  );
};

export default HtmlToPdfConverter;