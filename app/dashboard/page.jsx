'use client';

import { useState } from 'react';
import styles from './dashboard.module.css';
import { Sparkles, ArrowLeft, Wind, Moon, Feather, Activity, CheckCircle2, Lock } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert('Maaf, energi semesta sedang padat. Sistem kami tidak dapat memproses data Anda saat ini.');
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
    <div className={styles.dashboardContainer}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          <ArrowLeft size={20} style={{ color: 'var(--text-muted)' }} />
          <Sparkles className={styles.logoIcon} />
          Sadar.ai
        </Link>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Lock size={14} /> Terenkripsi
        </div>
      </header>

      <main className={styles.mainContent}>
        {/* PHASE 1: INTAKE FORM */}
        {!isLoading && !result && (
          <div className={styles.intakeSection}>
            <h1>Apa yang sedang membebani Anda?</h1>
            <p>Ceritakan masalah karir, finansial, hubungan, atau arah hidup Anda. Sadar.ai akan menganalisis pola pikir, emosi, dan menyelaraskan vibrasi Anda.</p>
            
            <div className={styles.suggestionGrid}>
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

            <form onSubmit={handleSubmit}>
              <textarea
                className={styles.textarea}
                placeholder="Tuliskan keluh kesah Anda secara jujur di sini..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button 
                type="submit" 
                className={styles.btnSubmit}
                disabled={!input.trim()}
              >
                <Sparkles size={20} /> Mulai Analisis Energi
              </button>
            </form>
          </div>
        )}

        {/* PHASE 2: LOADING STATE */}
        {isLoading && (
          <div className={styles.loadingSection}>
            <div className={styles.scanner}>
              <div className={styles.scannerInner}></div>
            </div>
            <h2>Membaca Frekuensi Vibrasi...</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Mensinkronkan pola emosi Anda dengan Grand Design Semesta.</p>
          </div>
        )}

        {/* PHASE 3: DASHBOARD RESULTS */}
        {!isLoading && result && (
          <div className={styles.dashboardGrid}>
            <div className={styles.cardFull} style={{ textAlign: 'center', background: 'transparent', border: 'none', boxShadow: 'none', padding: '0' }}>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Laporan Kesadaran Diri Anda</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Hasil analisis berbasis frekuensi dan vibrasi dari keluhan Anda.</p>
            </div>

            {/* VIBRATION METRIC */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <Moon size={24} style={{ color: 'var(--accent-purple)' }}/>
                <h2 className={styles.cardTitle}>Vibrasi Saat Ini</h2>
              </div>
              <p className={styles.insightText}>{result.emotional_state}</p>
              <div className={styles.vibeMeter}>
                <div className={styles.vibeFill}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <span>Low Vibe</span>
                <span>High Vibe</span>
              </div>
            </div>

            {/* GRAND DESIGN */}
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <Wind size={24} style={{ color: 'var(--accent-blue)' }}/>
                <h2 className={styles.cardTitle}>Grand Design Semesta</h2>
              </div>
              <p className={styles.insightText}>{result.grand_design}</p>
            </div>

            {/* CAKRA ANALYSIS */}
            <div className={styles.cardFull}>
              <div className={styles.cardHeader}>
                <Activity size={24} style={{ color: 'var(--accent-green)' }}/>
                <h2 className={styles.cardTitle}>Analisis Aliran Cakra & Energi</h2>
              </div>
              <p className={styles.insightText}>{result.cakra_analysis}</p>
            </div>

            {/* ACTION PLAN CHECKLIST */}
            <div className={styles.cardFull}>
              <div className={styles.cardHeader}>
                <Feather size={24} style={{ color: 'var(--accent-gold)' }}/>
                <h2 className={styles.cardTitle}>Langkah Penyelarasan (Action Plan)</h2>
              </div>
              {result.action_plan && (
                <ul className={styles.checklist}>
                  {result.action_plan.map((item, index) => (
                    <li key={index} className={styles.checklistItem}>
                      <CheckCircle2 size={20} className={styles.checkIcon} />
                      <span className={styles.insightText}>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* MISSING DATA INFO */}
            {result.missing_data && result.missing_data.length > 0 && (
              <div className={styles.cardFull} style={{ background: 'var(--surface)', border: '1px dashed var(--border)' }}>
                <p style={{ color: 'var(--text-secondary)' }}>
                  <strong>Insight Tambahan:</strong> Untuk mendapatkan panduan yang lebih presisi (berdasarkan Astrologi/Human Design), Anda bisa melengkapi data berikut di masa depan: {result.missing_data.join(', ')}.
                </p>
              </div>
            )}

            {/* UPGRADE BANNER / HOOK */}
            <div className={`${styles.cardFull} ${styles.upgradeBanner}`}>
              <div className={styles.upgradeText}>
                <h3>{result.hook_message || "Ingin Panduan yang Lebih Mendalam?"}</h3>
                <p>Dapatkan E-book panduan penyelarasan energi gratis atau jadwalkan konsultasi langsung via WhatsApp dengan tim kami.</p>
              </div>
              <a href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20mendapatkan%20E-book%20atau%20konsultasi%20Sadar.ai" target="_blank" rel="noopener noreferrer" className={styles.btnUpgrade}>
                Hubungi via WhatsApp
              </a>
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '2rem' }}>
              <button 
                onClick={() => { setResult(null); setInput(''); }} 
                style={{ background: 'transparent', border: '1px solid var(--border)', padding: '0.75rem 1.5rem', borderRadius: '24px', cursor: 'pointer', fontWeight: '600' }}
              >
                Mulai Sesi Baru
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
