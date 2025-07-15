import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-b from-red-50 to-white text-center p-6">
      <AlertTriangle size={80} className="text-red-500 mb-4" />
      <h1 className="text-4xl font-bold mb-2 text-green-600">404 - Page Not Found</h1>
      <p className="text-gray-600 mb-6 max-w-md">
        Oops! The page you are looking for doesn't exist or has been moved.
      </p>
      <button
        onClick={() => navigate('/')}
        className="btn bg-green-500 text-white hover:bg-green-600 px-6 rounded-xl shadow-md"
      >
        Go to Home
      </button>
    </div>
  );
};

export default ErrorPage;
