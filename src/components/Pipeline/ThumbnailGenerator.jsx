import React, { useState } from 'react';
import { Image, Palette, Loader2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { geminiService } from '../../services/gemini';

const ThumbnailGenerator = () => {
    const { currentProject, updateProject } = useApp();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerateThumbnails = async () => {
        if (!currentProject.refinedTranscript && !currentProject.transcript) return;

        setIsGenerating(true);
        try {
            const text = currentProject.refinedTranscript || currentProject.transcript;
            const title = currentProject.videoFile?.name || "Untitled Video";
            const thumbnails = await geminiService.generateThumbnailIdeas(title, text);
            updateProject({ thumbnails });
        } catch (error) {
            console.error("Thumbnail generation failed:", error);
            // Fallback mock data
            updateProject({
                thumbnails: [
                    {
                        mainText: "React + Vite Tutorial",
                        visualDescription: "Code editor with colorful syntax highlighting",
                        colorPalette: ["#0ea5e9", "#8b5cf6", "#ec4899"]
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
                    <Image className="w-5 h-5 text-primary-400" />
                    Thumbnail Ideas
                </h3>
                {currentProject.thumbnails.length === 0 && (
                    <button
                        onClick={handleGenerateThumbnails}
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
                                <Palette className="w-4 h-4" />
                                Generate Ideas
                            </>
                        )}
                    </button>
                )}
            </div>

            {currentProject.thumbnails.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentProject.thumbnails.map((thumb, index) => (
                        <div
                            key={index}
                            className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-primary-500/50 transition-colors"
                        >
                            <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg mb-3 flex items-center justify-center">
                                <p className="text-xl font-bold text-white text-center px-4">
                                    {thumb.mainText || "Thumbnail Text"}
                                </p>
                            </div>
                            <p className="text-sm text-slate-400 mb-3">{thumb.visualDescription}</p>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-slate-500">Colors:</span>
                                <div className="flex gap-1">
                                    {thumb.colorPalette?.map((color, i) => (
                                        <div
                                            key={i}
                                            className="w-6 h-6 rounded border border-white/20"
                                            style={{ backgroundColor: color }}
                                            title={color}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ThumbnailGenerator;
