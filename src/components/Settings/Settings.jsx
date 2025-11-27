import React from 'react';

const Settings = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold">Settings</h2>

            <div className="glass-panel p-6 space-y-4">
                <h3 className="text-xl font-semibold">API Configuration</h3>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-400">Gemini API Key</label>
                    <input
                        type="password"
                        value="**********************"
                        disabled
                        className="input-field opacity-50 cursor-not-allowed"
                    />
                    <p className="text-xs text-slate-500">Managed via .env file</p>
                </div>
            </div>

            <div className="glass-panel p-6 space-y-4">
                <h3 className="text-xl font-semibold">User Profile</h3>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-400">Display Name</label>
                    <input type="text" defaultValue="Creator" className="input-field" />
                </div>
            </div>
        </div>
    );
};

export default Settings;
