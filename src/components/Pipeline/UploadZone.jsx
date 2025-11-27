import React, { useCallback, useState } from 'react';
import { Upload, FileVideo, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const UploadZone = () => {
    const { updateProject, currentProject } = useApp();
    const [isDragging, setIsDragging] = useState(false);

    const onDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const onDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const onDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            handleFile(files[0]);
        }
    }, []);

    const onFileSelect = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        if (file.type.startsWith('video/') || file.type.startsWith('audio/')) {
            // Create a fake URL for preview
            const url = URL.createObjectURL(file);
            updateProject({
                videoFile: file,
                videoUrl: url,
                // Reset other states
                transcript: '',
                refinedTranscript: '',
                clips: []
            });
        } else {
            alert('Please upload a video or audio file.');
        }
    };

    const clearFile = () => {
        if (currentProject.videoUrl) {
            URL.revokeObjectURL(currentProject.videoUrl);
        }
        updateProject({
            videoFile: null,
            videoUrl: null,
            transcript: '',
            refinedTranscript: '',
            clips: []
        });
    };

    if (currentProject.videoFile) {
        return (
            <div className="glass-panel p-6 animate-fade-in">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary-500/20 rounded-lg">
                            <FileVideo className="w-6 h-6 text-primary-400" />
                        </div>
                        <div>
                            <h3 className="font-medium text-white">{currentProject.videoFile.name}</h3>
                            <p className="text-sm text-slate-400">
                                {(currentProject.videoFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={clearFile}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {currentProject.videoUrl && (
                    <div className="rounded-lg overflow-hidden bg-black aspect-video">
                        <video
                            src={currentProject.videoUrl}
                            controls
                            className="w-full h-full object-contain"
                        />
                    </div>
                )}
            </div>
        );
    }

    return (
        <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`
        relative group cursor-pointer
        glass-panel p-12 flex flex-col items-center justify-center 
        border-2 border-dashed transition-all duration-300
        ${isDragging
                    ? 'border-primary-500 bg-primary-500/10 scale-[1.02]'
                    : 'border-slate-700 hover:border-primary-500/50 hover:bg-white/5'
                }
      `}
        >
            <input
                type="file"
                accept="video/*,audio/*"
                onChange={onFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            <div className="p-4 bg-slate-800 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <Upload className={`w-8 h-8 ${isDragging ? 'text-primary-400' : 'text-slate-400'}`} />
            </div>

            <h3 className="text-xl font-semibold mb-2 text-white">Upload Media</h3>
            <p className="text-slate-400 text-center max-w-sm mb-6">
                Drag and drop your video or audio file here, or click to browse.
            </p>

            <div className="flex gap-4 text-xs text-slate-500 uppercase tracking-wider">
                <span>MP4</span>
                <span>MOV</span>
                <span>MP3</span>
                <span>WAV</span>
            </div>
        </div>
    );
};

export default UploadZone;
