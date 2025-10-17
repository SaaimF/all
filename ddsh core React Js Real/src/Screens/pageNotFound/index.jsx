import React from "react";
import { Link } from "react-router-dom"; // if you're using React Router

const NotFoundPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white px-4">
            <h1 className="text-7xl font-extrabold mb-4">404</h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-2">
                Page Not Found
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 max-w-md mb-6">
                Sorry, the page you are looking for does not exist or has been moved.
            </p>
            <Link
                to={-1}
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition"
            >
                Go Back
            </Link>
        </div>
    );
};

export default NotFoundPage;
