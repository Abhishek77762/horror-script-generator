import React from 'react';
import { Copy } from 'lucide-react';

const TopicSelector = ({ topics, onSelect, loading }) => {
    const copyToClipboard = (e, text) => {
        e.stopPropagation();
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    if (loading) {
        return (
            <div className="text-center py-10">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-900 mx-auto mb-4"></div>
                <p className="text-xl text-gray-400">Summoning dark concepts...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-red-700 mb-4">Step 1: Choose Your Nightmare</h2>
            <div className="grid gap-4 md:grid-cols-2">
                {topics.map((topic, index) => (
                    <div
                        key={index}
                        className="horror-card group relative"
                        onClick={() => onSelect(topic)}
                    >
                        <p className="text-lg font-medium pr-8">{topic}</p>
                        <button
                            onClick={(e) => copyToClipboard(e, topic)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                            title="Copy Topic"
                        >
                            <Copy size={18} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopicSelector;
