import React, { useState } from 'react';
import { FileText, Wand2, Play, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { geminiService } from '../../services/gemini';

const TranscriptView = () => {
    const { currentProject, updateProject } = useApp();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isRefining, setIsRefining] = useState(false);

    // Mock STT function
    const handleGenerateTranscript = async () => {
        setIsProcessing(true);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Mock transcript based on file name or generic text
        const mockText = `
      welcome back to the channel today we're going to talk about how to build a react application using vite and tailwind css.
      first of all you need to install node js on your machine. once you have that you can run the create vite command.
      it's really simple and fast. i love using tailwind because it makes styling so much easier.
      you don't have to write custom css files anymore. just use the utility classes.
      in this video i'll show you step by step how to set everything up.
      so let's dive in and get started. don't forget to subscribe if you like this content.
    `;

        updateProject({ transcript: mockText.trim() });
        setIsProcessing(false);
    };

    const handleRefineTranscript = async () => {
        if (!currentProject.transcript) return;

        setIsRefining(true);
        try {
            const refined = await geminiService.refineTranscript(currentProject.transcript);
            updateProject({ refinedTranscript: refined });
        } catch (error) {
            console.error("Refinement failed:", error);
            // Fallback for demo if API fails/key invalid
            updateProject({ refinedTranscript: currentProject.transcript });
        } finally {
            setIsRefining(false);
        }
    };

    if (!currentProject.videoFile) return null;

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Step 1: Generate Transcript */}
            <div className="glass-panel p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary-400" />
                        Transcript
                    </h3>
                    {!currentProject.transcript && (
                        <button
                            onClick={handleGenerateTranscript}
                            disabled={isProcessing}
                            className="btn-primary flex items-center gap-2"
                        >
                            {isProcessing ? (
                                <>Processing...</>
                            ) : (
                                <>
                                    <Play className="w-4 h-4" />
                                    Generate Transcript (Mock)
                                </>
                            )}
                        </button>
                    )}
                </div>

                {currentProject.transcript && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Raw Transcript */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Original</label>
                                <textarea
                                    value={currentProject.transcript}
                                    onChange={(e) => updateProject({ transcript: e.target.value })}
                                    className="w-full h-64 bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-sm text-slate-300 focus:outline-none focus:border-primary-500 resize-none"
                                    placeholder="Transcript will appear here..."
                                />
                            </div>

                            {/* Refined Transcript */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Refined (Gemini)</label>
                                    <button
                                        onClick={handleRefineTranscript}
                                        disabled={isRefining}
                                        className="text-xs flex items-center gap-1 text-primary-400 hover:text-primary-300 transition-colors"
                                    >
                                        <Wand2 className="w-3 h-3" />
                                        {isRefining ? 'Refining...' : 'Refine with AI'}
                                    </button>
                                </div>
                                <textarea
                                    value={currentProject.refinedTranscript || ''}
                                    readOnly
                                    className="w-full h-64 bg-slate-800/30 border border-slate-700/50 rounded-lg p-4 text-sm text-white focus:outline-none resize-none"
                                    placeholder="Refined text will appear here..."
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TranscriptView;
