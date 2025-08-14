import React from 'react';

const Container4: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 h-full min-h-[300px] lg:min-h-[400px]">
      <div className="relative h-full">
        {/* Container Label */}
        <div className="absolute top-0 right-0 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          Container 4
        </div>
        
        <div className="flex flex-col h-full">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Static Content Hub</h2>
          
          {/* Image Section */}
          <div className="relative mb-6 rounded-lg overflow-hidden">
            <img
              src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Team collaboration"
              className="w-full h-32 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/80 to-orange-500/80" />
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-white text-lg font-bold">Team Collaboration</h3>
            </div>
          </div>
          
          {/* Content Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">01</span>
                </div>
                <h4 className="font-semibold text-orange-900">Planning</h4>
              </div>
              <p className="text-orange-700 text-sm">
                Strategic planning and roadmap development for successful project execution.
              </p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">02</span>
                </div>
                <h4 className="font-semibold text-blue-900">Execution</h4>
              </div>
              <p className="text-blue-700 text-sm">
                Implementation of planned strategies with focus on quality and efficiency.
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">03</span>
                </div>
                <h4 className="font-semibold text-green-900">Review</h4>
              </div>
              <p className="text-green-700 text-sm">
                Continuous monitoring and optimization to ensure project success.
              </p>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">04</span>
                </div>
                <h4 className="font-semibold text-purple-900">Delivery</h4>
              </div>
              <p className="text-purple-700 text-sm">
                Final delivery with comprehensive documentation and support materials.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Container4;