import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, User, Send, Sparkles, Wand2, X, MessageSquare, CheckCircle2 } from 'lucide-react';

interface Suggestion {
    xAxis: string;
    yAxis: string;
    type: string;
    aggregate: string;
    title: string;
    explanation: string;
}

interface Message {
    role: 'user' | 'bot';
    text: string;
    suggestion?: Suggestion;
}

interface AiChatbotProps {
    onApplySuggestion: (s: Suggestion) => void;
    datasetColumns: any[];
}

export default function AiChatbot({ onApplySuggestion, datasetColumns }: AiChatbotProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: 'bot', text: 'Hello! I am your PrismFlow Assistant. Ask me to visualize something from your data!' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setIsLoading(true);

        try {
            const response = await fetch('/api/gemini/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg, columns: datasetColumns })
            });
            const data = await response.json();

            if (data.success) {
                setMessages(prev => [...prev, {
                    role: 'bot',
                    text: data.suggestion.explanation,
                    suggestion: data.suggestion
                }]);
            } else {
                setMessages(prev => [...prev, { role: 'bot', text: "Sorry, I couldn't process that. Make sure your Gemini API key is configured." }]);
            }
        } catch (err) {
            setMessages(prev => [...prev, { role: 'bot', text: "Connection error. Is the backend running?" }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Toggle */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50 group"
            >
                <MessageSquare className="w-6 h-6 group-hover:hidden" />
                <Wand2 className="w-6 h-6 hidden group-hover:block animate-pulse" />
            </button>

            {/* Chat Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: 400, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 400, opacity: 0 }}
                        className="fixed top-0 right-0 h-full w-96 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-[60] flex flex-col"
                    >
                        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-indigo-500" />
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200">Prism AI Assistant</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors">
                                <X className="w-4 h-4 text-slate-400" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] p-3 rounded-2xl text-xs ${m.role === 'user'
                                            ? 'bg-indigo-600 text-white rounded-tr-none'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-700'
                                        }`}>
                                        {m.text}
                                        {m.suggestion && (
                                            <div className="mt-3 p-3 bg-white dark:bg-slate-900 rounded-lg border border-indigo-200 dark:border-indigo-800 space-y-2">
                                                <div className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">{m.suggestion.type} Suggestion</div>
                                                <div className="text-xs font-black text-slate-900 dark:text-white">{m.suggestion.title}</div>
                                                <button
                                                    onClick={() => onApplySuggestion(m.suggestion!)}
                                                    className="w-full py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase rounded border border-indigo-100 dark:border-indigo-800 hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center gap-2"
                                                >
                                                    <CheckCircle2 className="w-3 h-3" /> Apply Config
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none animate-pulse">
                                        <div className="flex gap-1">
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <form onSubmit={handleSend} className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30">
                            <div className="relative">
                                <input
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    placeholder="e.g. 'Show me sales over time'"
                                    className="w-full pl-3 pr-10 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm"
                                />
                                <button type="submit" className="absolute right-2 top-2 p-1 text-indigo-500 hover:scale-110 transition-transform">
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
