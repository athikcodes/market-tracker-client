import React from "react";
import { useNavigate } from "react-router-dom";
import {  LockIcon } from "lucide-react";

const Forbidden = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-700 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-10 flex flex-col items-center">
        <LockIcon className="text-red-500 w-17 h-17 mb-4" />
        <h1 className="text-3xl font-bold mb-2 text-red-500">403 Forbidden</h1>
        <p className="mb-6 text-center max-w-md">
          Sorry, you don’t have permission to access this page.
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn btn-primary rounded-full px-6"
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default Forbidden;
