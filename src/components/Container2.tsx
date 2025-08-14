import React from 'react';

const Container2: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-full min-h-[300px] lg:min-h-[400px]">
      <div className="relative h-full">
        {/* Container Label */}
        <div className="absolute top-0 right-0 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          Container 2
        </div>
        
        <div className="flex flex-col h-full">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About Our Platform</h2>
          
          <div className="flex-1 space-y-4">
            <p className="text-gray-600 leading-relaxed">
              Our platform provides innovative solutions for modern businesses. We focus on 
              delivering exceptional user experiences through cutting-edge technology and 
              thoughtful design.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <h3 className="font-semibold text-blue-900 mb-2">Innovation</h3>
                <p className="text-blue-700 text-sm">
                  Cutting-edge solutions that drive success
                </p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <h3 className="font-semibold text-green-900 mb-2">Quality</h3>
                <p className="text-green-700 text-sm">
                  Excellence in every detail and interaction
                </p>
              </div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Key Features</h3>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  Responsive design across all devices
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  Interactive components and animations
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  Modern and accessible interface
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-4">
            <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Container2;