'use client';
import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { Send, User, MessageCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function DiscussionRoom({ courseId }: { courseId: string }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const socketRef = useRef<any>();

  useEffect(() => {
    socketRef.current = io('http://localhost:5000');
    
    socketRef.current.emit('join-course', courseId);

    socketRef.current.on('receive-message', (data: any) => {
      setMessages(prev => [...prev, data]);
    });

    return () => socketRef.current.disconnect();
  }, [courseId]);

  const sendMessage = () => {
    if (!input.trim()) return;
    
    const msgData = {
      courseId,
      user: user?.name || 'Anonymous',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    socketRef.current.emit('send-message', msgData);
    setInput('');
  };

  return (
    <div className="discussion-room glass-panel mt-8">
      <div className="chat-header p-4 border-bottom flex-center gap-2">
        <MessageCircle size={20} className="text-primary" />
        <h4 className="font-bold">Course Discussion</h4>
      </div>

      <div className="chat-messages p-4" style={{ height: '300px', overflowY: 'auto' }}>
        {messages.length === 0 && <p className="text-center text-secondary text-sm mt-12">No messages yet. Start the conversation!</p>}
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 mb-4 ${m.user === user?.name ? 'flex-row-reverse' : ''}`}>
            <div className="avatar flex-center justify-center" style={{ width: '32px', height: '32px', fontSize: '10px' }}>
              {m.user[0]}
            </div>
            <div className={`p-3 rounded-lg text-sm max-w-[80%] ${m.user === user?.name ? 'bg-primary text-white' : 'bg-surface/50'}`}>
              <div className="flex-between gap-4 mb-1">
                <span className="font-bold text-[10px] uppercase opacity-70">{m.user}</span>
                <span className="text-[10px] opacity-50">{m.time}</span>
              </div>
              <p>{m.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="chat-input-area p-3 bg-black/40 border-t border-white/10 flex items-center gap-2">
        <input 
          type="text" 
          placeholder="Type a message..." 
          className="flex-1 bg-white/5 border border-white/10 rounded-lg outline-none text-sm px-4 py-2 text-white focus:border-primary transition-all"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button className="p-2 text-primary hover:text-white transition-colors" onClick={sendMessage}>
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
