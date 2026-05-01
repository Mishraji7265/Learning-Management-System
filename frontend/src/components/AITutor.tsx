'use client';
import { useState } from 'react';
import { MessageSquare, X, Send, Bot, Loader2, Mic, MicOff } from 'lucide-react';
import api from '@/lib/api';

export default function AITutor() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Hello! I am your AI Tutor. How can I help you with your learning today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const quickHelpOptions = [
    { label: '🎓 How to get Certificate?', value: 'How can I get my certificate?' },
    { label: '📚 How to start a course?', value: 'How do I start a new course?' },
    { label: '🛠 Technical Support', value: 'I need technical help with the platform.' },
    { label: '💡 AI Recommendation', value: 'Tell me about my personalized path.' }
  ];

  const handleQuickHelp = (query: string) => {
    setInput(query);
    // Auto trigger send
    setTimeout(() => handleSend(query), 100);
  };

  const handleSend = async (overrideInput?: string) => {
    const textToSend = overrideInput || input;
    if (!textToSend.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setInput('');
    setLoading(true);

    // Predefined logic for platform help (so it works even if AI is offline)
    if (textToSend.toLowerCase().includes('certificate')) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'bot', text: 'To download your certificate, go to the "Achievements" section in your sidebar. Once you complete 100% of a course, the "Claim Certificate" button will appear!' }]);
        setLoading(false);
      }, 1000);
      return;
    }

    try {
      const { data } = await api.post('/ai/tutor', { 
        message: textToSend,
        context: window.location.pathname 
      });
      setMessages(prev => [...prev, { role: 'bot', text: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: 'I am currently having trouble connecting to my AI brain, but I can help with platform basics! Try asking about certificates or course progress.' }]);
    } finally {
      setLoading(false);
    }
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Your browser does not support voice recognition.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.start();
  };

  return (
    <div className="ai-tutor-widget">
      {!isOpen && (
        <button className="tutor-toggle glass-panel" onClick={() => setIsOpen(true)}>
          <Bot size={24} />
          <span>AI Tutor</span>
        </button>
      )}

      {isOpen && (
        <div className="tutor-chat-window glass-panel animate-fade-in">
          <div className="chat-header flex-between">
            <div className="flex-center gap-2">
              <Bot size={20} className="text-primary" />
              <span className="font-bold">AI Learning Tutor</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="close-btn"><X size={18} /></button>
          </div>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`message-bubble ${m.role}`}>
                {m.text}
              </div>
            ))}
            {loading && <div className="message-bubble bot"><Loader2 size={18} className="animate-spin" /></div>}
            
            {!loading && messages.length === 1 && (
              <div className="quick-help-grid mt-4">
                {quickHelpOptions.map((opt, i) => (
                  <button key={i} className="quick-opt-btn" onClick={() => handleQuickHelp(opt.value)}>
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="chat-input-area">
            <button 
              onClick={startListening} 
              className={`mic-btn ${isListening ? 'active' : ''}`}
              title="Voice Input"
              style={{ background: 'transparent', border: 'none', color: isListening ? '#ef4444' : '#94a3b8', cursor: 'pointer', padding: '0.5rem' }}
            >
              {isListening ? <MicOff size={18} className="animate-pulse" /> : <Mic size={18} />}
            </button>
            <input 
              type="text" 
              placeholder="Ask a question..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={() => handleSend()} disabled={loading}><Send size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
