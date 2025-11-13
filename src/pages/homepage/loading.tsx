import React from 'react';

const Loading: React.FC = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="text-white text-xl font-medium">Searching with AI</div>
    </div>
  );
};

export default Loading;

