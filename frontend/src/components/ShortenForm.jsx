import React, { useState } from 'react';
import axios from 'axios';
import { Link2, ArrowRight, Loader2 } from 'lucide-react';

const ShortenForm = ({ onUrlShortened }) => {
    const [longUrl, setLongUrl] = useState('');
    const [customAlias, setCustomAlias] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // In a real app the base URL would be in .env
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await axios.post(`${apiUrl}/api/shorten`, {
                longUrl,
                customAlias: customAlias.trim() || undefined
            });
            onUrlShortened(res.data);
            setLongUrl('');
            setCustomAlias('');
        } catch (err) {
            setError(err.response?.data?.error || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto bg-gray-800 p-6 md:p-8 rounded-xl shadow-2xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Shorten Your Link
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Link2 className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="url"
                        placeholder="Paste your long URL here..."
                        required
                        value={longUrl}
                        onChange={(e) => setLongUrl(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 transition"
                    />
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                    <input
                        type="text"
                        placeholder="Custom alias (optional)"
                        maxLength={20}
                        value={customAlias}
                        onChange={(e) => setCustomAlias(e.target.value)}
                        className="flex-1 px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-white placeholder-gray-400 transition"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg transform transition hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[140px]"
                    >
                        {loading ? <Loader2 className="animate-spin h-5 w-5" /> : <>Shorten <ArrowRight className="h-5 w-5" /></>}
                    </button>
                </div>

                {error && (
                    <div className="p-3 bg-red-900/30 border border-red-500/50 rounded text-red-200 text-sm text-center animate-pulse">
                        {error}
                    </div>
                )}
            </form>
        </div>
    );
};

export default ShortenForm;
