import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    const handleNewProject = () => {
        navigate('/pipeline');
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold">Welcome back, Creator</h2>
                <button className="btn-primary" onClick={handleNewProject}>New Project</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel p-6">
                    <h3 className="text-lg font-semibold mb-2">Recent Activity</h3>
                    <p className="text-slate-400">No recent projects.</p>
                </div>
                <div className="glass-panel p-6">
                    <h3 className="text-lg font-semibold mb-2">Quick Stats</h3>
                    <p className="text-slate-400">0 minutes processed this month.</p>
                </div>
                <div className="glass-panel p-6">
                    <h3 className="text-lg font-semibold mb-2">Companion Status</h3>
                    <p className="text-slate-400">Ready to assist.</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
