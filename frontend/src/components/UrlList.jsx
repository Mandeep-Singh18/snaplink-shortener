import React, { useState } from 'react';
import { Copy, ExternalLink, QrCode, Check } from 'lucide-react';

const UrlList = ({ urls }) => {
    const [copied, setCopied] = useState(null);

    if (!urls || urls.length === 0) return null;

    const copyToClipboard = (text, code) => {
        navigator.clipboard.writeText(text);
        setCopied(code);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <div className="w-full max-w-4xl mx-auto mt-12 px-4 space-y-4">
            <h3 className="text-xl font-semibold text-gray-300 mb-4">Your Recent Links</h3>
            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-gray-700/50 text-gray-200 uppercase font-medium">
                            <tr>
                                <th className="px-6 py-4">Short Link</th>
                                <th className="px-6 py-4">Original URL</th>
                                <th className="px-6 py-4 text-center">Clicks</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {[...urls].reverse().map((url) => (
                                <tr key={url.code} className="hover:bg-gray-700/30 transition">
                                    <td className="px-6 py-4 font-medium text-blue-400 whitespace-nowrap">
                                        <a href={url.shortUrl} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-2">
                                            {url.shortUrl.replace(/^https?:\/\//, '')}
                                            <ExternalLink className="h-3 w-3" />
                                        </a>
                                    </td>
                                    <td className="px-6 py-4 max-w-xs truncate text-gray-500" title={url.longUrl}>
                                        {url.longUrl}
                                    </td>
                                    <td className="px-6 py-4 text-center text-white font-bold bg-gray-700/20">
                                        {url.clicks || 0}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => copyToClipboard(url.shortUrl, url.code)}
                                                className={`p-2 rounded-lg transition-colors ${copied === url.code ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white'}`}
                                                title="Copy"
                                            >
                                                {copied === url.code ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                            </button>
                                            <button
                                                className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-gray-300 hover:text-white transition"
                                                title="QR Code (Not Implemented)"
                                                onClick={() => alert(`QR Code feature for ${url.code} is coming soon!`)}
                                            >
                                                <QrCode className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UrlList;
