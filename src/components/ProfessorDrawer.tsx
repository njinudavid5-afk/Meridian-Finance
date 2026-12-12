import React, { useState } from 'react';
import { X, Send, Loader2, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentDay: number;
  lessonTitle: string;
  moduleTitle: string;
  weakAreas: string[];
}

export const ProfessorDrawer: React.FC<Props> = ({
  isOpen,
  onClose,
  currentDay,
  lessonTitle,
  moduleTitle,
  weakAreas,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: `Welcome to Office Hours. We are currently examining Day ${currentDay}: "${lessonTitle}" (${moduleTitle}). Ask any conceptual, mathematical, Kenyan market, or Python quantitative question.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const q = input.trim();
    const nextMessages: ChatMessage[] = [...messages, { role: 'user', text: q }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/professor/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          currentDay,
          lessonTitle,
          moduleTitle,
          weakAreas,
          history: nextMessages,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to reach professor.');
      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (err: unknown) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Professor service notice: ${err instanceof Error ? err.message : 'Request failed.'}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/35 z-40"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 right-0 h-full w-full max-w-lg bg-white border-l border-slate-200 z-50 flex flex-col shadow-2xl"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-blue-700" />
                <div>
                  <h2 className="text-base font-semibold text-slate-900">University Finance Professor</h2>
                  <p className="text-xs text-slate-500">
                    Day {currentDay} · {moduleTitle}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close professor office hours"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FAFBFD]">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-blue-700 text-white ml-8'
                      : 'bg-white border border-slate-200 text-slate-800 mr-6'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {loading && (
                <div className="p-4 rounded-xl bg-white border border-slate-200 text-slate-500 mr-6 inline-flex items-center gap-2 text-xs">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-700" />
                  <span>Preparing rigorous explanation...</span>
                </div>
              )}
            </div>

            <form onSubmit={sendQuestion} className="p-4 border-t border-slate-200 bg-white flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about mechanisms, formulas, or Kenya/global markets..."
                className="flex-1 px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50 cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Ask</span>
              </button>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
