import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Container1 from './components/Container1';
import Container2 from './components/Container2';
import Container3 from './components/Container3';
import Container4 from './components/Container4';
import Container5 from './components/Container5';
import Container6 from './components/Container6';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header onToggleSidebar={toggleSidebar} />
      
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <div className="flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 transition-all duration-300 pt-16">
          {/* Desktop Grid Layout */}
          <div className="hidden lg:grid lg:grid-cols-3 lg:grid-rows-2 lg:gap-6 p-6 min-h-[calc(100vh-4rem)]">
            <div className="col-span-1 row-span-1">
              <Container1 />
            </div>
            <div className="col-span-1 row-span-1">
              <Container2 />
            </div>
            <div className="col-span-1 row-span-1">
              <Container3 />
            </div>
            <div className="col-span-1 row-span-1">
              <Container4 />
            </div>
            <div className="col-span-1 row-span-1">
              <Container5 />
            </div>
            <div className="col-span-1 row-span-1">
              <Container6 />
            </div>
          </div>

          {/* Mobile Stacked Layout */}
          <div className="lg:hidden flex flex-col gap-4 p-4 pt-4">
            <Container1 />
            <Container2 />
            <Container3 />
            <Container4 />
            <Container5 />
            <Container6 />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;