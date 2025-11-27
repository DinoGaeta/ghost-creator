import React from 'react';
import UploadZone from './UploadZone';
import TranscriptView from './TranscriptView';
import ClipSuggestions from './ClipSuggestions';
import ThumbnailGenerator from './ThumbnailGenerator';
import { useApp } from '../../context/AppContext';

const Pipeline = () => {
  const { currentProject } = useApp();

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Content Pipeline
          </h2>
          <p className="text-slate-400 mt-1">
            Upload, transcribe, and repurpose your content.
          </p>
        </div>
      </div>

      {/* Upload Section */}
      <section className="space-y-4">
        <UploadZone />
      </section>

      {/* Transcript & Processing Section */}
      {currentProject.videoFile && (
        <section className="space-y-6 animate-slide-up">
          <TranscriptView />

          {/* Content Repurposing */}
          {currentProject.transcript && (
            <div className="grid grid-cols-1 gap-6">
              <ClipSuggestions />
              <ThumbnailGenerator />
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default Pipeline;
