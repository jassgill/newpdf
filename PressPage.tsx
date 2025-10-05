import React from 'react';

const newsArticles = [
  {
    outlet: 'Tech Today',
    title: 'PDF Mantra Revolutionizes Document Management for Free',
    date: 'October 26, 2023',
    link: '#',
  },
  {
    outlet: 'Web App Weekly',
    title: 'The Only PDF Tool You\'ll Ever Need is Now in Your Browser',
    date: 'October 15, 2023',
    link: '#',
  },
  {
    outlet: 'Startup Stories',
    title: 'How PDF Mantra is Challenging the Giants of the PDF Industry',
    date: 'September 30, 2023',
    link: '#',
  },
];

const PressPage: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">Press & Media</h1>
      <div className="max-w-4xl mx-auto">
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Media Kit</h2>
          <p className="text-gray-700 mb-4">
            For all press and media inquiries, please download our comprehensive media kit. It includes our logo, brand guidelines, company background, and high-resolution images.
          </p>
          <a href="#" className="bg-red-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-600 transition-colors inline-block">
            Download Media Kit (.zip)
          </a>
        </div>
        
        <h2 className="text-3xl font-bold text-gray-800 mb-6">In The News</h2>
        <div className="space-y-6">
          {newsArticles.map((article, index) => (
            <a href={article.link} key={index} className="block p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200 hover:shadow-md">
              <p className="font-semibold text-gray-500 text-sm">{article.outlet} - {article.date}</p>
              <h3 className="text-xl font-bold text-gray-800 mt-1">{article.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PressPage;