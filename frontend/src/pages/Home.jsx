import React, { useState } from 'react';
import ShortenForm from '../components/ShortenForm';
import UrlList from '../components/UrlList';

const Home = () => {
    // In a real app, this state might be global or fetched from API if auth exists
    // Load from local storage initially
    const [urls, setUrls] = useState(() => {
        const saved = localStorage.getItem('shortenedUrls');
        return saved ? JSON.parse(saved) : [];
    });

    const handleUrlShortened = (newUrl) => {
        const updatedUrls = [...urls, newUrl];
        setUrls(updatedUrls);
        localStorage.setItem('shortenedUrls', JSON.stringify(updatedUrls));
    };

    return (
        <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-black">
            <div className="text-center mb-16 space-y-4">
                <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 pb-2 animate-fade-in-down">
                    SnapLink
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    The simplest way to make your links manageable and trackable.
                </p>
            </div>

            <ShortenForm onUrlShortened={handleUrlShortened} />

            <UrlList urls={urls} />

            <footer className="mt-24 text-center text-gray-600 text-sm">
                <p>Designed for simplicity & performance.</p>
            </footer>
        </div>
    );
};

export default Home;
