import React from "react";

import { AlertTriangle } from "lucide-react";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-xl"
      >
        {/* Icon */}
        <div className="flex justify-center mb-3">
          <div className="bg-red-500/10 p-5 rounded-full">
            <AlertTriangle className="w-12 h-12 text-red-500" />
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-6xl font-bold mb-3">404</h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-2">Oops! Page not found</h2>

        {/* Description */}
        <p className="text-slate-400 mb-3">
          The page you're looking for doesn't exist or has been moved. <br />
          Please check the URL or go back to the homepage.
        </p>

        {/* Buttons */}
        <div className="justify-items-center">
          <button
            className="btn btn-primary p-2"
            onClick={() => (window.location.href = "/")}
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
