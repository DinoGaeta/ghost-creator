import React from 'react';
import { LayoutDashboard, FileVideo, MessageSquare, Settings, Ghost } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: FileVideo, label: 'Pipeline', path: '/pipeline' },
        { icon: MessageSquare, label: 'Companion', path: '/companion' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <div className="w-64 h-screen bg-slate-900/50 backdrop-blur-xl border-r border-glassBorder flex flex-col p-4 fixed left-0 top-0 z-50">
            <div className="flex items-center gap-3 px-4 py-6 mb-6">
                <div className="p-2 bg-primary-500/20 rounded-lg">
                    <Ghost className="w-6 h-6 text-primary-400" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                    Ghost Creator
                </h1>
            </div>

            <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                    ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20'
                                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <Icon className={`w-5 h-5 ${isActive ? 'text-primary-400' : 'text-slate-500 group-hover:text-white'}`} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto p-4 bg-glass rounded-xl border border-glassBorder">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-medium text-slate-400">System Online</span>
                </div>
                <div className="text-xs text-slate-500">
                    v0.1.0 MVP
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
