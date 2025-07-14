import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const Loading = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] text-center">
      <FaSpinner className="animate-spin text-primary text-4xl mb-2" />
      <p className="text-base text-gray-500">{text}</p>
    </div>
  );
};

export default Loading;
