import React from 'react';
import { ArrowLeft, Copy, Film, Mic } from 'lucide-react';

const ClipDisplay = ({ clips, onBack, loading }) => {
    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert('Copied!');
    };

    if (loading) {
        return (
            <div className="text-center py-10">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-900 mx-auto mb-4"></div>
                <p className="text-xl text-gray-400">Summoning the visuals...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
                <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-2xl font-bold text-red-700">Step 3: Production Prompts</h2>
            </div>

            <div className="space-y-8">
                {clips.map((clip, index) => (
                    <div key={index} className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
                        <div className="bg-zinc-950 px-4 py-2 border-b border-zinc-800 flex justify-between items-center">
                            <h3 className="font-bold text-red-600">Clip {clip.clip_number}</h3>
                            <button
                                onClick={() => copyToClipboard(`Video: ${clip.video_prompt}\nAudio: ${clip.audio_script}`)}
                                className="text-xs text-gray-500 hover:text-white flex items-center gap-1"
                            >
                                <Copy size={14} /> Copy All
                            </button>
                        </div>

                        <div className="p-4 space-y-4">
                            {/* Video Prompt */}
                            <div className="relative group">
                                <div className="flex items-center gap-2 text-gray-400 mb-1">
                                    <Film size={16} />
                                    <span className="text-sm uppercase tracking-wider font-semibold">Video Prompt</span>
                                </div>
                                <div className="bg-black/50 p-3 rounded text-gray-300 text-sm border border-zinc-900 group-hover:border-zinc-700 transition-colors">
                                    {clip.video_prompt}
                                </div>
                                <button
                                    onClick={() => copyToClipboard(clip.video_prompt)}
                                    className="absolute top-8 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-800 p-1.5 rounded text-white"
                                    title="Copy Video Prompt"
                                >
                                    <Copy size={16} />
                                </button>
                            </div>

                            {/* Audio Script */}
                            <div className="relative group">
                                <div className="flex items-center gap-2 text-gray-400 mb-1">
                                    <Mic size={16} />
                                    <span className="text-sm uppercase tracking-wider font-semibold">Audio Script</span>
                                </div>
                                <div className="bg-black/50 p-3 rounded text-gray-300 text-sm italic border border-zinc-900 group-hover:border-zinc-700 transition-colors">
                                    "{clip.audio_script}"
                                </div>
                                <button
                                    onClick={() => copyToClipboard(clip.audio_script)}
                                    className="absolute top-8 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-800 p-1.5 rounded text-white"
                                    title="Copy Audio Script"
                                >
                                    <Copy size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ClipDisplay;
