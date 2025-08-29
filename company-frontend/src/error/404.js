import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-r from-green-300 to-blue-500">
            <div className="text-center">
                <h1 className="text-9xl font-extrabold text-white">404</h1>
                <p className="text-2xl font-semibold text-white mt-4">
                    Oops! The page you're looking for doesn't exist.
                </p>
                <p className="text-lg text-white/90 mt-2">
                    It might have been removed or you may have mistyped the URL.
                </p>
                <div className="mt-6">
                    <Link
                        to="/"
                        className="bg-white text-green-600 font-semibold py-3 px-6 rounded-md shadow-md hover:bg-green-600 hover:text-white transition duration-300"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
