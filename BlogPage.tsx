import React from 'react';

const blogPosts = [
  {
    title: 'Unlock Your Documents: A Complete Guide to Editing PDFs for Free',
    excerpt: 'Tired of hitting a wall when you need to make a quick change to a PDF? This guide breaks down how you can edit PDF files for free. We\'ll cover everything from adding text and images to filling out forms, all without expensive software.',
    imageUrl: 'https://images.unsplash.com/photo-1572044162444-24c9562b5333?q=80&w=400&auto=format&fit=crop',
  },
  {
    title: 'Smart Compression: How to Reduce PDF File Size Without Losing Quality',
    excerpt: 'Large PDF files are a nightmare to email and share. Learn the secrets of smart compression to make your PDFs smaller. We show you how to shrink file sizes significantly while keeping your images and text sharp and readable, ensuring no quality is lost.',
    imageUrl: 'https://images.unsplash.com/photo-1555949963-ff98c872d2e3?q=80&w=400&auto=format&fit=crop',
  },
  {
    title: 'From Word to PDF: The Easiest Way to Convert Documents Flawlessly',
    excerpt: 'Ensure your documents look the same on every device. Converting from Word to PDF is essential for professional sharing. This guide covers the fastest way to turn your .docx files into secure, perfectly formatted PDFs that anyone can open and view.',
    imageUrl: 'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=400&auto=format&fit=crop',
  },
  {
    title: 'The Ultimate Guide to e-Signatures: How to Sign any PDF Electronically',
    excerpt: 'Say goodbye to printing and scanning forever. Electronic signatures are the future of signing documents. Learn how to securely sign any PDF online in just a few clicks and discover how to create a legally binding signature that speeds up your entire workflow.',
    imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e2775d2?q=80&w=400&auto=format&fit=crop',
  },
];

const BlogPage: React.FC = () => {
  const handleReadMoreClick = () => {
    alert('Full blog post coming soon!');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">Our Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {blogPosts.map((post, index) => (
          <div key={index} className="bg-gray-50 rounded-lg shadow-md overflow-hidden group transition-transform duration-300 hover:-translate-y-1 flex flex-col">
            <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
            <div className="p-6 flex flex-col flex-grow">
              <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors flex-grow">{post.title}</h2>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <button onClick={handleReadMoreClick} className="text-red-500 font-semibold mt-auto inline-block text-left w-fit transition-colors hover:text-red-700 hover:underline">
                Read More &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;