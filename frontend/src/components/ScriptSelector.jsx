import React from 'react';
import { ArrowLeft, Copy } from 'lucide-react';

const ScriptSelector = ({ scripts, onSelect, onBack, loading }) => {
    const copyToClipboard = (e, text) => {
        e.stopPropagation();
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    if (loading) {
        return (
            <div className="text-center py-10">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-900 mx-auto mb-4"></div>
                <p className="text-xl text-gray-400">Whispering forbidden tales...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-2xl font-bold text-red-700">Step 2: Select a Script</h2>
            </div>

            <div className="space-y-4">
                {scripts.map((script, index) => (
                    <div
                        key={index}
                        className="horror-card group relative hover:border-red-600"
                        onClick={() => onSelect(script)}
                    >
                        <div className="whitespace-pre-wrap text-gray-300 pr-10">{script}</div>
                        <button
                            onClick={(e) => copyToClipboard(e, script)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                            title="Copy Script"
                        >
                            <Copy size={20} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ScriptSelector;
