import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { geminiService } from '../../services/gemini';

const Companion = () => {
    const { companionHistory, addToHistory, userProfile } = useApp();
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [companionHistory]);

    const handleSendMessage = async () => {
        if (!inputMessage.trim() || isLoading) return;

        const userMessage = {
            role: 'user',
            content: inputMessage,
            timestamp: new Date().toISOString()
        };

        // Add user message to history
        addToHistory(userMessage);
        setInputMessage('');
        setIsLoading(true);

        try {
            // Get AI response
            const aiResponse = await geminiService.chatWithCompanion(
                inputMessage,
                companionHistory,
                userProfile
            );

            const assistantMessage = {
                role: 'assistant',
                content: aiResponse,
                timestamp: new Date().toISOString()
            };

            addToHistory(assistantMessage);
        } catch (error) {
            console.error('Error getting AI response:', error);
            const errorMessage = {
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please make sure your Gemini API key is configured correctly in the .env file.',
                timestamp: new Date().toISOString()
            };
            addToHistory(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col glass-panel overflow-hidden">
            <div className="p-4 border-b border-glassBorder">
                <h2 className="text-xl font-bold">AI Companion</h2>
                <p className="text-sm text-slate-400">Your personal creative assistant</p>
            </div>

            <div className="flex-1 p-4 overflow-y-auto">
                {/* Initial greeting */}
                <div className="flex justify-start mb-4">
                    <div className="bg-slate-800 p-3 rounded-xl rounded-tl-none max-w-[80%]">
                        <p>Hello! I'm your creative companion. How can I help you today?</p>
                    </div>
                </div>

                {/* Conversation history */}
                {companionHistory.map((message, index) => (
                    <div
                        key={index}
                        className={`flex mb-4 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`p-3 rounded-xl max-w-[80%] ${message.role === 'user'
                                    ? 'bg-primary-600 rounded-tr-none'
                                    : 'bg-slate-800 rounded-tl-none'
                                }`}
                        >
                            <p className="whitespace-pre-wrap">{message.content}</p>
                            <span className="text-xs text-slate-400 mt-1 block">
                                {new Date(message.timestamp).toLocaleTimeString()}
                            </span>
                        </div>
                    </div>
                ))}

                {/* Loading indicator */}
                {isLoading && (
                    <div className="flex justify-start mb-4">
                        <div className="bg-slate-800 p-3 rounded-xl rounded-tl-none">
                            <div className="flex gap-1">
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-glassBorder bg-slate-900/30">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Type a message..."
                        className="input-field"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        disabled={isLoading}
                    />
                    <button
                        className="btn-primary"
                        onClick={handleSendMessage}
                        disabled={isLoading || !inputMessage.trim()}
                    >
                        {isLoading ? 'Sending...' : 'Send'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Companion;
