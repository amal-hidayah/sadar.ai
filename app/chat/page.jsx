'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './chat.module.css';
import { Send, Sparkles, User, ArrowLeft, Wind, Moon, Feather, Activity } from 'lucide-react';
import Link from 'next/link';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content: 'Selamat datang di ruang aman Anda. Ceritakan apa yang sedang menjadi beban pikiran Anda hari ini (karir, finansial, hubungan, atau arah hidup). Mari kita luruskan frekuensinya bersama.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: userMessage }),
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      
      // Format the AI response from the structured JSON into a readable HTML string
      let aiResponseText = '';
      
      if (data.emotional_state) {
        aiResponseText += `<h3>Vibrasi Saat Ini</h3><p>${data.emotional_state}</p>`;
      }
      if (data.grand_design) {
        aiResponseText += `<h3>Grand Design Semesta</h3><p>${data.grand_design}</p>`;
      }
      if (data.cakra_analysis) {
        aiResponseText += `<h3>Analisis Energi & Cakra</h3><p>${data.cakra_analysis}</p>`;
      }
      if (data.action_plan && data.action_plan.length > 0) {
        aiResponseText += `<h3>Langkah Penyelarasan</h3><ul>`;
        data.action_plan.forEach(plan => {
          aiResponseText += `<li>${plan}</li>`;
        });
        aiResponseText += `</ul>`;
      }
      if (data.missing_data && data.missing_data.length > 0) {
        aiResponseText += `<p><em>Info: Untuk analisis ke depannya, Anda bisa melengkapi data berikut: ${data.missing_data.join(', ')}.</em></p>`;
      }
      if (data.hook_message) {
        aiResponseText += `<p style="margin-top:1.5rem;"><strong>${data.hook_message}</strong></p>`;
      }

      setMessages(prev => [...prev, { role: 'ai', contentHTML: aiResponseText }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: 'Maaf, energi semesta sedang padat. Sistem kami tidak dapat memproses pesan Anda saat ini. Silakan coba lagi.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "Saya merasa buntu dalam karir",
    "Uang selalu habis padahal gaji besar",
    "Saya kehilangan arah hidup",
    "Sulit melepaskan masa lalu"
  ];

  return (
    <div className={styles.chatContainer}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          <ArrowLeft size={20} style={{ color: 'var(--text-muted)' }} />
          <Sparkles className={styles.logoIcon} />
          Sadar.ai
        </Link>
      </header>

      <div className={styles.chatArea}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`${styles.messageWrapper} ${msg.role === 'user' ? styles.userWrapper : styles.aiWrapper}`}>
            <div className={`${styles.avatar} ${msg.role === 'user' ? styles.userAvatar : styles.aiAvatar}`}>
              {msg.role === 'user' ? <User size={20} /> : <Sparkles size={20} />}
            </div>
            <div className={`${styles.messageBubble} ${msg.role === 'user' ? styles.userBubble : styles.aiBubble}`}>
              {msg.contentHTML ? (
                <div className={styles.aiContent} dangerouslySetInnerHTML={{ __html: msg.contentHTML }} />
              ) : (
                msg.content
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className={`${styles.messageWrapper} ${styles.aiWrapper}`}>
            <div className={`${styles.avatar} ${styles.aiAvatar}`}>
              <Sparkles size={20} />
            </div>
            <div className={`${styles.messageBubble} ${styles.aiBubble}`}>
              <div className={styles.typingIndicator}>
                <div className={styles.dot}></div>
                <div className={styles.dot}></div>
                <div className={styles.dot}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className={styles.inputArea}>
        <div style={{ width: '100%', maxWidth: '800px' }}>
          {messages.length === 1 && (
            <div className={styles.suggestionContainer}>
              {suggestions.map((text, i) => (
                <button 
                  key={i} 
                  className={styles.suggestionChip}
                  onClick={() => setInput(text)}
                >
                  {text}
                </button>
              ))}
            </div>
          )}
          
          <form className={styles.inputContainer} onSubmit={handleSubmit}>
            <input
              type="text"
              className={styles.input}
              placeholder="Ketik beban pikiran Anda di sini..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button 
              type="submit" 
              className={styles.sendButton}
              disabled={!input.trim() || isLoading}
            >
              <Send size={18} />
            </button>
          </form>
          <div style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Sadar.ai dapat membuat kesalahan analisis. Selalu gunakan kebijaksanaan Anda.
          </div>
        </div>
      </div>
    </div>
  );
}
