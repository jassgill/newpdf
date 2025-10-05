import React from 'react';

const LegalPage: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">Legal & Privacy</h1>
      <div className="prose prose-lg max-w-4xl mx-auto text-gray-700">
        
        <h2 className="text-3xl font-bold text-gray-800 mt-12 mb-4">Terms of Service</h2>
        <p>Last updated: October 27, 2023</p>
        <p>
          Welcome to PDF Mantra. By accessing or using our website and services, you agree to be bound by these Terms of Service and our Privacy Policy. Please read them carefully. The services are provided "as is" without any warranties. We reserve the right to modify or discontinue the service at any time.
        </p>
        <p>
          You agree not to use the service for any illegal or unauthorized purpose. You are responsible for all data, text, and links that you upload, post, and share via the service. We are not responsible for the content posted on the service by its users.
        </p>
        
        <h2 className="text-3xl font-bold text-gray-800 mt-12 mb-4">Privacy Policy</h2>
        <p>
          Your privacy is important to us. It is PDF Mantra's policy to respect your privacy regarding any information we may collect from you across our website.
        </p>
        <p>
          <strong>File Security:</strong> We understand the sensitivity of the documents you process. All files uploaded to our service are automatically deleted from our servers after a short period (typically 1-2 hours). We do not access, copy, or analyze your files in any way. All file processing is done automatically.
        </p>
        <p>
          <strong>Information We Collect:</strong> We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We may collect non-personally identifying information of the sort that web browsers and servers typically make available, such as the browser type, language preference, referring site, and the date and time of each visitor request.
        </p>
        <p>
          <strong>Use of Information:</strong> We use the information we collect to operate, maintain, and provide the features and functionality of the service, as well as to communicate with you. We do not share your personally identifying information with third parties, except as required by law.
        </p>
      </div>
    </div>
  );
};

export default LegalPage;