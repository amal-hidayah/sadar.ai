'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { Sparkles, MessageCircle, ShieldCheck, Lock, Activity, Wind, BookOpen, ChevronRight, Star, Menu, X, Moon } from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleWaSubmit = (e) => {
    e.preventDefault();
    const phone = e.target.elements.phone.value;
    if (phone) {
      window.open(`https://wa.me/6281234567890?text=Halo,%20saya%20${phone}%20ingin%20mendapatkan%20E-book%20gratis%20Sadar.ai`, '_blank');
    }
  };

  return (
    <div className={styles.container}>
      {/* NAVBAR */}
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo}>
          <Sparkles className={styles.logoIcon} />
          Sadar.ai
        </Link>
        <div className={styles.navLinks}>
          <a href="#fitur" className={styles.navLink}>Fitur</a>
          <a href="#cara-kerja" className={styles.navLink}>Cara Kerja</a>
          <a href="#pricing" className={styles.navLink}>Harga</a>
          <Link href="/dashboard" className={styles.btnPrimary} style={{ padding: '0.5rem 1rem' }}>Mulai Curhat</Link>
        </div>
        <button className={styles.mobileMenuBtn} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className={styles.mobileMenu}>
            <a href="#fitur" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Fitur</a>
            <a href="#cara-kerja" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Cara Kerja</a>
            <a href="#pricing" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Harga</a>
            <Link href="/dashboard" className={styles.btnPrimary} onClick={() => setIsMenuOpen(false)} style={{ width: '100%', textAlign: 'center', marginTop: '1rem' }}>Mulai Curhat</Link>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <h1 className={styles.headline}>
          Temukan Arah Hidupmu dengan <span className={styles.textHighlight}>AI yang Memahami Kamu</span>
        </h1>
        <p className={styles.subheadline}>
          Curhat, analisis, dan dapatkan insight kehidupan berbasis AI secara rasional & bijaksana. Ruang aman Anda untuk bertumbuh tanpa dihakimi.
        </p>
        <div className={styles.heroBtns}>
          <Link href="/dashboard" className={styles.btnPrimary}>
            <MessageCircle size={20} />
            Mulai Curhat Sekarang
          </Link>
          <a href="#fitur" className={styles.btnSecondary}>Pelajari Lebih Lanjut</a>
        </div>

        {/* INTERACTIVE PREVIEW */}
        <div className={styles.previewContainer}>
          <div className={styles.previewHeader}>
            <Sparkles size={16} className={styles.logoIcon} />
            Simulasi Sadar.ai
          </div>
          <div className={styles.previewChat}>
            <div className={`${styles.bubble} ${styles.bubbleUser}`}>
              "Saya merasa sangat bingung akhir-akhir ini. Pekerjaan terasa menekan, dan saya sering cemas tentang masa depan."
            </div>
            <div className={`${styles.bubble} ${styles.bubbleAi}`}>
              Terima kasih telah berbagi. Kecemasan Anda sangat valid. Mari kita urai benang kusut ini perlahan. Vibrasi kecemasan sering kali bersumber dari kebutuhan kita untuk mengendalikan apa yang belum terjadi (masa depan)...
            </div>
          </div>
          <Link href="/dashboard" style={{ textDecoration: 'none' }}>
            <div className={styles.previewInput}>
              <span>Ketik keluh kesah Anda di sini...</span>
              <div style={{ background: 'var(--accent-blue)', color: 'white', padding: '0.5rem', borderRadius: '50%', display: 'flex' }}>
                <ChevronRight size={16} />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className={styles.trustSection}>
        <div className={styles.trustLabel}>Mengapa Memilih Sadar.ai</div>
        <div className={styles.trustGrid}>
          <div className={styles.trustItem}>
            <ShieldCheck size={24} className={styles.trustIcon} />
            Berbasis AI & Rasional
          </div>
          <div className={styles.trustItem}>
            <Sparkles size={24} className={styles.trustIcon} />
            Bukan Paranormal
          </div>
          <div className={styles.trustItem}>
            <Lock size={24} className={styles.trustIcon} />
            Privasi Aman 100%
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="fitur" className={styles.featuresSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Fitur Kesadaran Diri</h2>
          <p className={styles.sectionSubtitle}>Teknologi yang dirancang untuk membedah masalah Anda secara mendalam dan terstruktur.</p>
        </div>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><Wind size={24} /></div>
            <h3 className={styles.featureTitle}>Insight Grand Design</h3>
            <p className={styles.featureDesc}>Pahami siklus kehidupan dan hukum tarik-menarik yang sedang bekerja pada fase Anda saat ini.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><Activity size={24} /></div>
            <h3 className={styles.featureTitle}>Analisis Cakra & Energi</h3>
            <p className={styles.featureDesc}>Identifikasi hambatan energi secara psikologis untuk melepaskan beban yang tidak kasat mata.</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><BookOpen size={24} /></div>
            <h3 className={styles.featureTitle}>Panduan Meditasi Eksak</h3>
            <p className={styles.featureDesc}>Dapatkan instruksi pernapasan, visualisasi, dan mantra spesifik yang disesuaikan untuk masalah Anda.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="cara-kerja" className={styles.stepsSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Bagaimana Sadar.ai Bekerja?</h2>
        </div>
        <div className={styles.stepsList}>
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>1</div>
            <div className={styles.stepContent}>
              <h3>Curhat Secara Bebas</h3>
              <p>Ceritakan masalah karir, uang, atau asmara Anda di ruang chat yang aman.</p>
            </div>
          </div>
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>2</div>
            <div className={styles.stepContent}>
              <h3>AI Melakukan Analisis</h3>
              <p>Sistem membedah pola pikir, emosi dominan, dan frekuensi vibrasi Anda.</p>
            </div>
          </div>
          <div className={styles.stepItem}>
            <div className={styles.stepNumber}>3</div>
            <div className={styles.stepContent}>
              <h3>Dapatkan Insight & Rencana Aksi</h3>
              <p>Terima panduan Grand Design dan teknik penyelarasan yang sangat spesifik.</p>
            </div>
          </div>
        </div>
      </section>

      {/* EBOOK COLLECTION SECTION */}
      <section id="koleksi-ebook" className={styles.ebookSection}>
        <div className={styles.ebookHeader}>
          <h2>Koleksi E-Book Penyelarasan Energi</h2>
          <p>Pilih panduan spesifik yang sesuai dengan fase kehidupan Anda saat ini untuk mempercepat proses penyelarasan.</p>
        </div>
        <div className={styles.ebookGrid}>
          <div className={styles.ebookCard}>
            <BookOpen size={32} style={{ color: 'var(--accent-blue)' }} />
            <div className={styles.ebookTitle}>Dasar Law of Attraction</div>
            <div className={styles.ebookDesc}>Panduan dasar untuk memahami cara kerja semesta dan pikiran bawah sadar Anda.</div>
            <div className={styles.ebookPrice}>Rp 49.000</div>
            <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
          </div>
          <div className={styles.ebookCard}>
            <Wind size={32} style={{ color: 'var(--accent-green)' }} />
            <div className={styles.ebookTitle}>Panduan Grounding & Meditasi</div>
            <div className={styles.ebookDesc}>Teknik eksak pernapasan dan visualisasi untuk menghilangkan kecemasan.</div>
            <div className={styles.ebookPrice}>Rp 59.000</div>
            <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
          </div>
          <div className={styles.ebookCard}>
            <Activity size={32} style={{ color: 'var(--accent-purple)' }} />
            <div className={styles.ebookTitle}>Menyembuhkan Inner Child</div>
            <div className={styles.ebookDesc}>Langkah demi langkah memutus rantai trauma masa lalu dan memaafkan diri sendiri.</div>
            <div className={styles.ebookPrice}>Rp 69.000</div>
            <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
          </div>
          <div className={styles.ebookCard}>
            <Moon size={32} style={{ color: 'var(--accent-gold)' }} />
            <div className={styles.ebookTitle}>Astrologi & Energi Bawaan</div>
            <div className={styles.ebookDesc}>Membaca potensi diri berdasarkan tanggal, jam, dan tempat lahir.</div>
            <div className={styles.ebookPrice}>Rp 89.000</div>
            <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
          </div>
          <div className={styles.ebookCard}>
            <Sparkles size={32} style={{ color: 'var(--accent-blue)' }} />
            <div className={styles.ebookTitle}>Masterclass: Vibrasi Kesuksesan</div>
            <div className={styles.ebookDesc}>Panduan komprehensif untuk menarik kelimpahan materi dan kedamaian spiritual.</div>
            <div className={styles.ebookPrice}>Rp 99.000</div>
            <button className={styles.btnBuyEbook}>Beli E-Book Ini</button>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="pricing" className={styles.membershipSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Gabung Komunitas Sadar.ai</h2>
          <p className={styles.sectionSubtitle}>Dapatkan akses penuh ke seluruh ekosistem penyelarasan energi dan bertumbuh bersama komunitas yang sadar.</p>
        </div>
        <div className={styles.membershipContainer}>
          <div className={styles.membershipInfo}>
            <div className={styles.membershipBadge}>✦ MEMBERSHIP</div>
            <h3 className={styles.membershipTitle}>Kesadaran Penuh</h3>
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
              <span className={styles.membershipPriceValue}>Rp 99.000</span>
              <span className={styles.pricePeriod}>/bulan</span>
            </div>
            <button className={styles.btnMembership}>Gabung Membership Sekarang</button>
            <p className={styles.membershipNote}>Bisa berhenti kapan saja. Tanpa kontrak.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}>
          <Sparkles className={styles.logoIcon} /> Sadar.ai
        </div>
        <p>© 2026 Sadar.ai Spiritual & Life Coach. All rights reserved.</p>
        <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>Bukan layanan psikologis klinis maupun mistis.</p>
      </footer>
    </div>
  );
}

// Helper component for checkmark since it was not imported above to save space
function CheckCircle2(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size} height={props.size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  );
}
