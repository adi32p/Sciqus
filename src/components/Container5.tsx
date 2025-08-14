import React, { useState } from 'react';

const Container5: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'A' | 'B'>('A');

  const contentA = {
    title: 'Option A: Advanced Analytics',
    description: 'Comprehensive data analysis and insights for your business growth.',
    features: [
      'Real-time data processing',
      'Custom dashboard creation',
      'Advanced reporting tools',
      'Predictive analytics'
    ],
    color: 'blue'
  };

  const contentB = {
    title: 'Option B: User Experience',
    description: 'Focus on creating exceptional user experiences and interface design.',
    features: [
      'User research and testing',
      'Interface design optimization',
      'Accessibility improvements',
      'Performance enhancement'
    ],
    color: 'teal'
  };

  const activeContent = activeTab === 'A' ? contentA : contentB;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-full min-h-[300px] lg:min-h-[400px]">
      <div className="relative h-full">
        {/* Container Label */}
        <div className="absolute top-0 right-0 bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          Container 5
        </div>
        
        <div className="flex flex-col h-full">
          {/* Tab Buttons */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab('A')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'A'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Option A
            </button>
            <button
              onClick={() => setActiveTab('B')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'B'
                  ? 'bg-teal-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Option B
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 transition-all duration-300">
            <div className={`p-4 rounded-lg border-2 ${
              activeContent.color === 'blue' 
                ? 'bg-blue-50 border-blue-200' 
                : 'bg-teal-50 border-teal-200'
            }`}>
              <h3 className={`text-xl font-bold mb-3 ${
                activeContent.color === 'blue' ? 'text-blue-900' : 'text-teal-900'
              }`}>
                {activeContent.title}
              </h3>
              
              <p className={`mb-4 ${
                activeContent.color === 'blue' ? 'text-blue-700' : 'text-teal-700'
              }`}>
                {activeContent.description}
              </p>
              
              <div className="space-y-3">
                <h4 className={`font-semibold ${
                  activeContent.color === 'blue' ? 'text-blue-900' : 'text-teal-900'
                }`}>
                  Key Features:
                </h4>
                <ul className="space-y-2">
                  {activeContent.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activeContent.color === 'blue' ? 'bg-blue-600' : 'bg-teal-600'
                      }`} />
                      <span className={
                        activeContent.color === 'blue' ? 'text-blue-800' : 'text-teal-800'
                      }>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Action Button */}
            <div className="mt-4">
              <button className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                activeContent.color === 'blue'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-teal-600 hover:bg-teal-700 text-white'
              }`}>
                Get Started with {activeTab === 'A' ? 'Analytics' : 'UX Design'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Container5;