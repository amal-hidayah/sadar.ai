'use client';

import { useState } from 'react';
import styles from './dashboard.module.css';
import { Sparkles, ArrowLeft, Wind, Moon, Feather, Activity, CheckCircle2, Lock, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [input, setInput] = useState('');
  const [formData, setFormData] = useState({
    nama: '',
    tanggalLahir: '',
    hariLahir: '',
    tempatLahir: '',
    golonganDarah: '',
    jamLahir: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, formData }),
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
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label>Nama Lengkap</label>
                  <input type="text" name="nama" value={formData.nama} onChange={handleFormChange} className={styles.inputField} placeholder="Contoh: Budi Santoso" required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Tanggal Lahir</label>
                  <input type="date" name="tanggalLahir" value={formData.tanggalLahir} onChange={handleFormChange} className={styles.inputField} required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Hari Lahir</label>
                  <input type="text" name="hariLahir" value={formData.hariLahir} onChange={handleFormChange} className={styles.inputField} placeholder="Contoh: Senin / Senin Legi" required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Tempat Lahir</label>
                  <input type="text" name="tempatLahir" value={formData.tempatLahir} onChange={handleFormChange} className={styles.inputField} placeholder="Contoh: Jakarta" required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Golongan Darah (Untuk Sifat)</label>
                  <select name="golonganDarah" value={formData.golonganDarah} onChange={handleFormChange} className={styles.inputField} required>
                    <option value="">Pilih Golongan Darah...</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="AB">AB</option>
                    <option value="O">O</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label>Jam Lahir (Optional)</label>
                  <input type="time" name="jamLahir" value={formData.jamLahir} onChange={handleFormChange} className={styles.inputField} />
                </div>
              </div>

              <textarea
                className={styles.textarea}
                placeholder="Tuliskan keluh kesah Anda secara jujur di sini..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                required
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
                <p>Lihat koleksi E-Book dan pilih panduan yang sesuai dengan fase kehidupan Anda di bawah ini.</p>
              </div>
            </div>

          </div>
        )}

        {/* EBOOK COLLECTION SECTION */}
        {!isLoading && result && (
          <div id="koleksi-ebook" className={styles.ebookSection}>
            <div className={styles.ebookHeader}>
              <h2>Koleksi E-Book Penyelarasan Energi</h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Pilih panduan spesifik yang sesuai dengan fase kehidupan Anda saat ini.</p>
            </div>
            <div className={styles.ebookGrid}>
              <div className={styles.ebookCard}>
                <BookOpen size={24} style={{ color: 'var(--accent-blue)' }} />
                <div className={styles.ebookTitle}>Dasar Law of Attraction</div>
                <div className={styles.ebookDesc}>Panduan dasar untuk memahami cara kerja semesta dan pikiran bawah sadar Anda.</div>
                <div className={styles.ebookPrice}>Rp 49.000</div>
                <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
              </div>
              <div className={styles.ebookCard}>
                <Wind size={24} style={{ color: 'var(--accent-green)' }} />
                <div className={styles.ebookTitle}>Panduan Grounding & Meditasi</div>
                <div className={styles.ebookDesc}>Teknik eksak pernapasan dan visualisasi untuk menghilangkan kecemasan.</div>
                <div className={styles.ebookPrice}>Rp 59.000</div>
                <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
              </div>
              <div className={styles.ebookCard}>
                <Activity size={24} style={{ color: 'var(--accent-purple)' }} />
                <div className={styles.ebookTitle}>Menyembuhkan Inner Child</div>
                <div className={styles.ebookDesc}>Langkah demi langkah memutus rantai trauma masa lalu dan memaafkan diri sendiri.</div>
                <div className={styles.ebookPrice}>Rp 69.000</div>
                <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
              </div>
              <div className={styles.ebookCard}>
                <Moon size={24} style={{ color: 'var(--accent-gold)' }} />
                <div className={styles.ebookTitle}>Astrologi & Energi Bawaan</div>
                <div className={styles.ebookDesc}>Membaca potensi diri berdasarkan tanggal, jam, dan tempat lahir.</div>
                <div className={styles.ebookPrice}>Rp 89.000</div>
                <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
              </div>
              <div className={styles.ebookCard}>
                <Sparkles size={24} style={{ color: 'var(--accent-blue)' }} />
                <div className={styles.ebookTitle}>Masterclass: Vibrasi Kesuksesan</div>
                <div className={styles.ebookDesc}>Panduan komprehensif untuk menarik kelimpahan materi dan kedamaian spiritual.</div>
                <div className={styles.ebookPrice}>Rp 99.000</div>
                <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
              </div>
            </div>
          </div>
        )}

        {/* MEMBERSHIP SECTION */}
        {!isLoading && result && (
          <div className={styles.membershipSection}>
            <div className={styles.membershipContainer}>
              <div className={styles.membershipInfo}>
                <div className={styles.membershipBadge}>✦ MEMBERSHIP</div>
                <h2>Gabung Komunitas Sadar.ai</h2>
                <p className={styles.membershipSubtitle}>Dapatkan akses penuh ke seluruh ekosistem penyelarasan energi dan bertumbuh bersama komunitas yang sadar.</p>
                <ul className={styles.benefitList}>
                  <li className={styles.benefitItem}>
                    <CheckCircle2 size={20} className={styles.benefitIcon} />
                    <span>Akses <strong>semua E-Book</strong> gratis (senilai Rp 365.000)</span>
                  </li>
                  <li className={styles.benefitItem}>
                    <CheckCircle2 size={20} className={styles.benefitIcon} />
                    <span>Analisis Cakra & Energi <strong>mendalam tanpa batas</strong></span>
                  </li>
                  <li className={styles.benefitItem}>
                    <CheckCircle2 size={20} className={styles.benefitIcon} />
                    <span>Grup eksklusif <strong>Komunitas Sadar</strong> (Telegram/WA)</span>
                  </li>
                  <li className={styles.benefitItem}>
                    <CheckCircle2 size={20} className={styles.benefitIcon} />
                    <span>Live session <strong>meditasi & sharing</strong> bulanan</span>
                  </li>
                  <li className={styles.benefitItem}>
                    <CheckCircle2 size={20} className={styles.benefitIcon} />
                    <span>Prioritas <strong>server AI</strong> untuk respons lebih cepat</span>
                  </li>
                  <li className={styles.benefitItem}>
                    <CheckCircle2 size={20} className={styles.benefitIcon} />
                    <span>E-Book baru setiap bulan <strong>langsung dikirim</strong></span>
                  </li>
                </ul>
              </div>
              <div className={styles.membershipCta}>
                <div className={styles.membershipPrice}>
                  <span className={styles.priceLabel}>Hanya</span>
                  <span className={styles.priceValue}>Rp 99.000</span>
                  <span className={styles.pricePeriod}>/bulan</span>
                </div>
                <button className={styles.btnMembership}>Gabung Membership Sekarang</button>
                <p className={styles.membershipNote}>Bisa berhenti kapan saja. Tanpa kontrak.</p>
              </div>
            </div>
          </div>
        )}

        {/* MULAI SESI BARU */}
        {!isLoading && result && (
          <div style={{ textAlign: 'center', padding: '3rem 0 4rem' }}>
            <button 
              onClick={() => { setResult(null); setInput(''); }} 
              style={{ background: 'transparent', border: '1px solid var(--border)', padding: '0.75rem 1.5rem', borderRadius: '24px', cursor: 'pointer', fontWeight: '600' }}
            >
              Mulai Sesi Baru
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
