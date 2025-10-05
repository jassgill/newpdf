import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">About PDF Mantra</h1>
      <div className="prose prose-lg max-w-4xl mx-auto text-gray-700">
        <p className="lead text-xl text-center mb-12">
          PDF Mantra was born from a simple idea: to make PDF management easy and accessible for everyone. We believe that dealing with documents shouldn't be a complicated or expensive task.
        </p>
        
        <h2 className="text-3xl font-bold text-gray-800 mt-12 mb-4">Our Mission</h2>
        <p>
          Our mission is to provide a comprehensive, reliable, and user-friendly suite of tools that empower users to handle their PDF files with ease. Whether you're a student, a professional, or just someone who needs to quickly manage a document, PDF Mantra is here to help. We are committed to keeping our core tools free and accessible on any device.
        </p>

        <h2 className="text-3xl font-bold text-gray-800 mt-12 mb-4">Our Story</h2>
        <p>
          Founded by a team of passionate developers and designers, PDF Mantra started as a small project to solve a common problem. We were tired of clunky software and expensive subscriptions for basic PDF tasks. We knew there had to be a better way. We focused on building a clean, intuitive interface powered by robust technology to deliver a seamless experience. Today, we are proud to serve millions of users worldwide, and we continue to innovate and add new features based on our community's feedback.
        </p>

        <h2 className="text-3xl font-bold text-gray-800 mt-12 mb-4">Why Choose Us?</h2>
        <ul>
            <li><strong>Completely Free:</strong> All essential tools are free to use, without hidden costs.</li>
            <li><strong>User-Friendly:</strong> Our intuitive interface makes PDF editing simple for everyone.</li>
            <li><strong>Secure:</strong> We respect your privacy. All files are processed securely and deleted from our servers automatically.</li>
            <li><strong>Cross-Platform:</strong> Access PDF Mantra from any browser on any device, whether you're on a desktop, tablet, or smartphone.</li>
        </ul>
      </div>
    </div>
  );
};

export default AboutPage;