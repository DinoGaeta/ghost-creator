import React, { useState } from 'react';
import { Scissors, Sparkles, Loader2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { geminiService } from '../../services/gemini';

const ClipSuggestions = () => {
    const { currentProject, updateProject } = useApp();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerateClips = async () => {
        if (!currentProject.refinedTranscript && !currentProject.transcript) return;

        setIsGenerating(true);
        try {
            const text = currentProject.refinedTranscript || currentProject.transcript;
            const clips = await geminiService.suggestClips(text);
            updateProject({ clips });
        } catch (error) {
            console.error("Clip generation failed:", error);
            // Fallback mock data
            updateProject({
                clips: [
                    {
                        headline: "React + Vite Setup Guide",
                        summary: "Quick tutorial on setting up a modern React project",
                        cta: "Watch full tutorial",
                        startText: "welcome back to the channel",
                        endText: "just use the utility classes"
                    }
                ]
            });
        } finally {
            setIsGenerating(false);
        }
    };

    if (!currentProject.transcript) return null;

    return (
        <div className="glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Scissors className="w-5 h-5 text-primary-400" />
                    Viral Clip Suggestions
                </h3>
                {currentProject.clips.length === 0 && (
                    <button
                        onClick={handleGenerateClips}
                        disabled={isGenerating}
                        className="btn-primary flex items-center gap-2"
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                Generate Clips
                            </>
                        )}
                    </button>
                )}
            </div>

            {currentProject.clips.length > 0 && (
                <div className="space-y-3">
                    {currentProject.clips.map((clip, index) => (
                        <div
                            key={index}
                            className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-primary-500/50 transition-colors"
                        >
                            <div className="flex items-start justify-between mb-2">
                                <h4 className="font-semibold text-white">{clip.headline}</h4>
                                <span className="text-xs bg-primary-500/20 text-primary-400 px-2 py-1 rounded">
                                    Clip {index + 1}
                                </span>
                            </div>
                            <p className="text-sm text-slate-400 mb-3">{clip.summary}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-slate-500">CTA: {clip.cta}</span>
                                <button className="text-xs text-primary-400 hover:text-primary-300">
                                    Export Clip
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ClipSuggestions;
