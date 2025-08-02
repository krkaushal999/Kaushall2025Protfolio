import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <span className="text-lg">Made with</span>
            <Heart className="w-5 h-5 text-red-500 fill-current" />
            <span className="text-lg">by Kaushal</span>
          </div>
          <p className="text-gray-400">
            © {new Date().getFullYear()} Kaushal. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Exploring data science frontiers, one algorithm at a time.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;