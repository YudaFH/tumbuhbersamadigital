"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, TrendingUp, Monitor, Bot, Video, Settings, ArrowRight } from "lucide-react";
import WebMockup from "@/components/WebMockup";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, v };
}

const S = {
  navy: "#101c2e",
  navyDark: "#081c35",
  red: "#bb0027",
  redHover: "#A70C25",
  bg: "#f9f9ff",
  surface: "#ffffff",
  lightSection: "#F5F6F7",
  border: "#E3E6EA",
  muted: "#5D6877",
  onVariant: "#44474d",
  onPrimaryContainer: "#7385a3",
};

const clients = ["Joudah Group", "Solusi Optima Indonesia", "KSPM Mercu Buana", "Pintu Acara", "Sahamara", "Noorly Digital"];

const services = [
  { num: "01", icon: Monitor, title: "Website Profesional", desc: "Landing page dan company profile premium dengan performa tinggi dan desain eksklusif." },
  { num: "02", icon: Bot, title: "Chatbot AI", desc: "Otomasi layanan pelanggan 24/7 menggunakan kecerdasan buatan yang terintegrasi WhatsApp." },
  { num: "03", icon: Video, title: "Video AI", desc: "Produksi konten video marketing berskala besar dengan teknologi generative AI yang efisien." },
  { num: "04", icon: Settings, title: "Custom System", desc: "Pengembangan aplikasi web internal, dashboard, dan sistem operasional bisnis kustom." },
];

const portfolioItems = [
  { name: "Joudah Group", type: "Corporate Website & Branding", url: "joudahgroup.com", mockup: { layout: "corporate" as const, accentColor: "#1a3a5c", bgColor: "#f8f8f6", headline: "Joudah Group", sub: "Trusted Since 1995", navItems: ["Home","About","Services","Contact"] } },
  { name: "Solusi Optima Indonesia", type: "Custom Management System", url: "solusi-optima.id", mockup: { layout: "platform" as const, accentColor: "#0d7377", bgColor: "#f5f9f9", headline: "Solusi Optima", sub: "Management Dashboard" } },
  { name: "Pintu Acara", type: "Event Booking Platform", url: "pintuacara.com", mockup: { layout: "event" as const, accentColor: "#7c3aed", bgColor: "#faf7ff", headline: "Pintu Acara", sub: "Temukan event terbaik" } },
];

const steps = [
  { num: "01", title: "Konsultasi", desc: "Analisis kebutuhan bisnis dan penentuan solusi digital yang tepat.", active: false },
  { num: "02", title: "Scope & DP", desc: "Penandatanganan kerja sama, detail timeline, dan pembayaran awal.", active: false },
  { num: "03", title: "Development", desc: "Proses desain UI/UX dan coding sistem oleh tim ahli kami.", active: false },
  { num: "04", title: "Launch", desc: "Review akhir, training penggunaan, dan serah terima aset digital.", active: true },
];

function ChatbotVisual() {
  const msgs = [
    { from: "user", text: "Halo, berapa harga paket website?" },
    { from: "bot", text: "Paket kami mulai dari Rp1.250.000! Ada 5 pilihan paket 🚀" },
    { from: "user", text: "Bisa lihat contoh dulu?" },
    { from: "bot", text: "Tentu! Cek portofolio kami di pintuacara.com atau joudahgroup.com" },
  ];
  return (
    <div style={{ width: "100%", height: "100%", background: "#0f1a2e", display: "flex", flexDirection: "column", padding: "16px 20px", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#bb0027,#ff4d6d)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Bot size={16} color="white" />
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "white" }}>TBD Assistant</div>
          <div style={{ fontSize: 10, color: "#22c55e" }}>● Online 24/7</div>
        </div>
      </div>
      {msgs.map((m, i) => (
        <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
          <div style={{
            background: m.from === "user" ? "#bb0027" : "rgba(255,255,255,0.08)",
            color: "white", padding: "8px 12px", borderRadius: m.from === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
            fontSize: 11, maxWidth: "75%", lineHeight: 1.5,
            border: m.from === "bot" ? "1px solid rgba(255,255,255,0.1)" : "none",
          }}>{m.text}</div>
        </div>
      ))}
    </div>
  );
}

function VideoAIVisual() {
  return (
    <div style={{ width: "100%", height: "100%", background: "#0f1a2e", display: "flex", flexDirection: "column", padding: "16px 20px", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#bb0027)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Video size={16} color="white" />
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "white" }}>Video AI Studio</div>
          <div style={{ fontSize: 10, color: "#a78bfa" }}>● Generating…</div>
        </div>
      </div>
      <div style={{ flex: 1, background: "rgba(124,58,237,0.15)", borderRadius: 10, border: "1px solid rgba(124,58,237,0.3)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(187,0,39,0.15) 100%)" }} />
        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, border: "2px solid rgba(255,255,255,0.3)" }}>
          <div style={{ width: 0, height: 0, borderTop: "8px solid transparent", borderBottom: "8px solid transparent", borderLeft: "14px solid white", marginLeft: 3 }} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        {["Reels", "TikTok", "YouTube"].map(t => (
          <div key={t} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: "3px 10px", fontSize: 10, color: "#c4b5fd" }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const sServices = useInView();
  const sFeatured = useInView();
  const sAI = useInView();
  const sPortfolio = useInView();
  const sProcess = useInView();
  const sCTA = useInView();

  return (
    <div style={{ background: S.bg }}>

      {/* ── HERO ── */}
      <section style={{ padding: "80px 24px 100px", background: S.surface, overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "7fr 5fr", gap: 64, alignItems: "center" }} className="hero-grid">
          {/* Left */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ fontFamily: "var(--font-inter)", fontSize: 12, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: S.red }}>
              Website Development & Digital Solution
            </span>

            <h1 className="font-jakarta" style={{
              fontSize: "clamp(36px, 4.5vw, 56px)", fontWeight: 700,
              lineHeight: 1.1, letterSpacing: "-0.02em", color: S.navy,
            }}>
              <span style={{ color: S.red }}>Solusi Digital</span>{" "}untuk Bisnis yang Ingin Tumbuh
            </h1>

            <p style={{ fontSize: 18, lineHeight: 1.6, color: S.muted, maxWidth: 520 }}>
              Kami membantu UMKM dan korporasi bertransformasi melalui website profesional, AI automation, dan strategi digital yang terukur. Fokus kami adalah pertumbuhan bisnis Anda.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 8 }}>
              <a href="https://wa.me/6285117758656?text=Halo, saya ingin konsultasi gratis"
                target="_blank" rel="noopener noreferrer"
                style={{
                  background: S.red, color: "white", padding: "16px 32px",
                  borderRadius: 8, fontSize: 16, fontWeight: 700,
                  boxShadow: "0 4px 16px rgba(187,0,39,0.25)",
                  display: "inline-flex", alignItems: "center", gap: 8,
                }}
                onMouseEnter={e => (e.currentTarget.style.background = S.redHover)}
                onMouseLeave={e => (e.currentTarget.style.background = S.red)}
              >Konsultasi Gratis</a>
              <Link href="/portofolio"
                style={{
                  border: `1px solid ${S.navy}`, color: S.navy,
                  padding: "16px 32px", borderRadius: 8, fontSize: 16, fontWeight: 700,
                  display: "inline-flex", alignItems: "center", gap: 8,
                  transition: "background 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = S.navy; e.currentTarget.style.color = "white"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.navy; }}
              >Lihat Portofolio</Link>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 16, paddingTop: 24, borderTop: `1px solid ${S.border}`, flexWrap: "wrap" }}>
              {[["Designer-Led", true], ["Bebas Maintenance", true], ["Scaleable Tech", true]].map(([label]) => (
                <div key={String(label)} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <CheckCircle2 size={18} color={S.red} fill={S.red} strokeWidth={0} />
                  <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: S.onVariant }}>{String(label)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: mockup */}
          <div style={{ position: "relative" }}>
            <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(7,27,52,0.12)", border: `1px solid ${S.border}` }}>
              <WebMockup url="tumbuhbersamadigital.com" layout="corporate" accentColor={S.red} bgColor="#f9f9ff"
                headline="Tumbuh Bersama Digital" sub="Solusi digital untuk bisnis berkembang"
                navItems={["Beranda","Layanan","Portfolio","Kontak"]} />
            </div>
            {/* Floating stat card */}
            <div style={{
              position: "absolute", bottom: -24, left: -24,
              background: S.surface, padding: "14px 20px", borderRadius: 12,
              boxShadow: "0 8px 30px rgba(7,27,52,0.1)", border: `1px solid ${S.border}`,
              display: "flex", alignItems: "center", gap: 12, zIndex: 1,
            }}>
              <div style={{ background: "rgba(187,0,39,0.1)", padding: 8, borderRadius: "50%" }}>
                <TrendingUp size={18} color={S.red} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, color: S.navy, fontFamily: "var(--font-jakarta)" }}>+150%</div>
                <div style={{ fontSize: 12, color: S.onVariant }}>User Engagement</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLIENT STRIP ── */}
      <div style={{ background: S.lightSection, padding: "40px 24px", borderTop: `1px solid ${S.border}`, borderBottom: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, opacity: 0.5, flexWrap: "wrap" }}>
            {clients.map(c => (
              <span key={c} className="font-jakarta" style={{ fontWeight: 700, fontSize: 17, color: S.navyDark, whiteSpace: "nowrap" }}>{c}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section ref={sServices.ref} style={{ padding: "120px 24px", background: S.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span className="growth-line" style={{ margin: "0 auto 12px" }} />
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: S.red, marginBottom: 12 }}>LAYANAN</p>
            <h2 className="font-jakarta" style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 600, lineHeight: 1.3, color: S.navy, maxWidth: 560, margin: "0 auto" }}>
              Solusi yang dibangun sesuai kebutuhan bisnis Anda.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }} className="services-grid">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="card" style={{
                  padding: 32, cursor: "default",
                  opacity: sServices.v ? 1 : 0,
                  transform: sServices.v ? "none" : "translateY(20px)",
                  transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                    <span className="font-jakarta" style={{ fontSize: 36, fontWeight: 700, color: S.border, lineHeight: 1 }}>{s.num}</span>
                    <Icon size={28} color={S.navy} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-jakarta" style={{ fontSize: 18, fontWeight: 600, color: S.navy, marginBottom: 10, lineHeight: 1.4 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: S.onVariant, lineHeight: 1.65 }}>{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED PACKAGE ── */}
      <section ref={sFeatured.ref} style={{ padding: "120px 24px", background: S.lightSection }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "5fr 7fr", gap: 64, alignItems: "center" }} className="featured-grid">
          <div style={{
            opacity: sFeatured.v ? 1 : 0, transform: sFeatured.v ? "none" : "translateX(-20px)",
            transition: "all 0.6s ease",
          }}>
            <span className="growth-line" />
            <h2 className="font-jakarta" style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 600, lineHeight: 1.3, color: S.navy, marginBottom: 20 }}>
              Investasi Terbaik untuk Kehadiran Digital Anda.
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: S.muted, marginBottom: 28 }}>
              Kami menawarkan paket transparan dengan kualitas designer-led. Cocok untuk bisnis yang ingin langsung go-digital tanpa ribet.
            </p>
            <Link href="/layanan" style={{ color: S.red, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 8, fontSize: 16 }}>
              Lihat semua paket mulai Rp1,25 juta <ArrowRight size={18} />
            </Link>
          </div>

          <div style={{
            background: S.surface, border: `2px solid ${S.red}`,
            borderRadius: 16, padding: 40, boxShadow: "0 20px 60px rgba(187,0,39,0.1)",
            position: "relative", overflow: "hidden",
            opacity: sFeatured.v ? 1 : 0, transform: sFeatured.v ? "none" : "translateX(20px)",
            transition: "all 0.6s ease 0.15s",
          }}>
            <div style={{
              position: "absolute", top: 0, right: 0,
              background: S.red, color: "white",
              padding: "6px 20px", borderBottomLeftRadius: 12,
              fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase",
            }}>MOST POPULAR</div>

            <div style={{ marginBottom: 28, paddingTop: 8 }}>
              <h3 className="font-jakarta" style={{ fontSize: 22, fontWeight: 700, color: S.navy, marginBottom: 8 }}>Paket Business</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span className="font-jakarta" style={{ fontSize: 38, fontWeight: 800, color: S.navy }}>Rp4.000.000</span>
                <span style={{ fontSize: 14, color: S.muted }}>/ sekali bayar</span>
              </div>
            </div>

            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
              {["Hingga 10 Halaman Custom Design", "Free Domain & Hosting (1 Tahun)", "Optimasi SEO & Kecepatan Google", "Integrasi WhatsApp & Analytics", "Support Pemeliharaan 3 Bulan"].map(f => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <CheckCircle2 size={18} color={S.red} fill={S.red} strokeWidth={0} style={{ flexShrink: 0 }} />
                  <span style={{ color: S.navy, fontSize: 15 }}>{f}</span>
                </li>
              ))}
            </ul>

            <a href="https://wa.me/6285117758656?text=Halo, saya tertarik dengan Paket Business"
              target="_blank" rel="noopener noreferrer"
              style={{
                display: "block", width: "100%", textAlign: "center",
                background: S.red, color: "white", padding: "16px",
                borderRadius: 8, fontSize: 16, fontWeight: 700,
              }}
              onMouseEnter={e => (e.currentTarget.style.background = S.redHover)}
              onMouseLeave={e => (e.currentTarget.style.background = S.red)}
            >Pilih Paket Business</a>
          </div>
        </div>
      </section>

      {/* ── AI SPOTLIGHT ── */}
      <section ref={sAI.ref} style={{ background: S.navyDark, padding: "120px 24px", overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <h2 className="font-jakarta" style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 600, color: "white", marginBottom: 16 }}>
              Masa Depan Bisnis Ada pada AI
            </h2>
            <p style={{ color: S.onPrimaryContainer, maxWidth: 480, margin: "0 auto", fontSize: 16, lineHeight: 1.65 }}>
              Kami mengintegrasikan teknologi terkini untuk membantu Anda bekerja lebih pintar, bukan lebih keras.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="ai-grid">
            {[
              {
                title: "Jawab pelanggan lebih cepat.",
                points: ["Tersedia 24/7 tanpa henti", "Paham konteks produk & harga", "Direct booking & lead capture"],
                cta: "Diskusikan Chatbot",
                visual: <ChatbotVisual />,
              },
              {
                title: "Produksi konten lebih efisien.",
                points: ["Script writing otomatis", "Avatar video realistis", "Multi-platform format (Reels/TikTok)"],
                cta: "Diskusikan Video AI",
                visual: <VideoAIVisual />,
              },
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", flexDirection: "column", gap: 0,
                background: "rgba(54,71,99,0.2)",
                borderRadius: 24, border: "1px solid rgba(54,71,99,0.3)",
                overflow: "hidden",
                opacity: sAI.v ? 1 : 0, transform: sAI.v ? "none" : "translateY(20px)",
                transition: `all 0.6s ease ${i * 0.15}s`,
              }}>
                <div style={{ aspectRatio: "16/9", overflow: "hidden" }}>
                  {item.visual}
                </div>
                <div style={{ padding: "28px 32px 32px" }}>
                  <h3 className="font-jakarta" style={{ fontSize: 20, fontWeight: 600, color: "white", marginBottom: 16 }}>{item.title}</h3>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                    {item.points.map(p => (
                      <li key={p} style={{ display: "flex", alignItems: "center", gap: 10, color: S.onPrimaryContainer, fontSize: 14 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: S.red, flexShrink: 0 }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <a href={`https://wa.me/6285117758656?text=Halo, saya ingin diskusikan ${item.cta}`}
                    target="_blank" rel="noopener noreferrer"
                    style={{ color: S.red, fontWeight: 700, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 6 }}>
                    {item.cta} <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section ref={sPortfolio.ref} style={{ padding: "120px 24px", background: S.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64, flexWrap: "wrap", gap: 20 }}>
            <div style={{ maxWidth: 480 }}>
              <span className="growth-line" />
              <h2 className="font-jakarta" style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 600, color: S.navy, lineHeight: 1.3 }}>
                Portfolio Pekerjaan Kami.
              </h2>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <span style={{ padding: "8px 20px", borderRadius: 100, border: `1px solid ${S.red}`, color: S.red, fontWeight: 600, fontSize: 14 }}>Semua</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="portfolio-grid">
            {portfolioItems.map((p, i) => (
              <a key={i} href={`https://${p.url}`} target="_blank" rel="noopener noreferrer"
                style={{
                  display: "block",
                  opacity: sPortfolio.v ? 1 : 0, transform: sPortfolio.v ? "none" : "translateY(20px)",
                  transition: `all 0.5s ease ${i * 0.1}s`,
                }}
                className="portfolio-card"
              >
                <div style={{ borderRadius: 12, overflow: "hidden", marginBottom: 20, border: `1px solid ${S.border}`, position: "relative" }} className="portfolio-mockup-wrap">
                  <WebMockup url={p.url} {...p.mockup} />
                  <div className="portfolio-overlay" style={{ position: "absolute", inset: 0, background: "rgba(187,0,39,0.08)", opacity: 0, display: "flex", alignItems: "center", justifyContent: "center", transition: "opacity 0.3s" }}>
                    <span style={{ background: S.surface, color: S.navy, padding: "8px 18px", borderRadius: 8, fontWeight: 700, fontSize: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}>View Project</span>
                  </div>
                </div>
                <h3 className="font-jakarta" style={{ fontSize: 18, fontWeight: 600, color: S.navy, marginBottom: 6 }}>{p.name}</h3>
                <p style={{ fontSize: 14, color: S.muted, marginBottom: 12 }}>{p.type}</p>
                <span style={{ color: S.red, fontWeight: 700, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 4 }}>
                  Lihat Project <ArrowUpRight size={14} />
                </span>
              </a>
            ))}
          </div>

          <div style={{ marginTop: 48, textAlign: "center" }}>
            <Link href="/portofolio"
              style={{
                border: `1px solid ${S.navy}`, color: S.navy,
                padding: "16px 36px", borderRadius: 8, fontSize: 16, fontWeight: 700,
                display: "inline-block", transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = S.navy; e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.navy; }}
            >Lihat Seluruh Portfolio</Link>
          </div>
        </div>
      </section>

      {/* ── WORK PROCESS ── */}
      <section ref={sProcess.ref} style={{ padding: "120px 24px", background: S.surface }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 80 }}>
            <span className="growth-line" style={{ margin: "0 auto 12px" }} />
            <h2 className="font-jakarta" style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 600, color: S.navy, marginBottom: 12 }}>
              Bagaimana Kami Bekerja.
            </h2>
            <p style={{ color: S.muted }}>Proses transparan dan profesional untuk hasil yang maksimal.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40, position: "relative" }} className="steps-grid">
            {/* Connector */}
            <div style={{ position: "absolute", top: 48, left: "12.5%", right: "12.5%", height: 1, background: S.border, zIndex: 0 }} className="steps-connector" />

            {steps.map((s, i) => (
              <div key={i} style={{
                display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
                opacity: sProcess.v ? 1 : 0, transform: sProcess.v ? "none" : "translateY(20px)",
                transition: `all 0.5s ease ${i * 0.12}s`,
              }}>
                <div style={{
                  width: 96, height: 96, borderRadius: "50%",
                  background: s.active ? S.red : S.surface,
                  border: `2px solid ${S.red}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 26, fontWeight: 800, color: s.active ? "white" : S.red,
                  fontFamily: "var(--font-jakarta)",
                  boxShadow: s.active ? `0 0 0 8px rgba(187,0,39,0.1)` : "0 4px 16px rgba(7,27,52,0.08)",
                  marginBottom: 24, position: "relative", zIndex: 1,
                }}>{s.num}</div>
                <h4 className="font-jakarta" style={{ fontSize: 17, fontWeight: 600, color: S.navy, marginBottom: 10 }}>{s.title}</h4>
                <p style={{ fontSize: 14, color: S.muted, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, background: S.lightSection, borderRadius: 12, padding: "16px 24px", border: `1px solid ${S.border}`, display: "flex", gap: 32, flexWrap: "wrap" }}>
            {["⏱ Starter/Basic: 7–10 hari kerja", "⏱ Business/Pro: 10–15 hari kerja", "📋 Penawaran berlaku 30 hari"].map(t => (
              <span key={t} style={{ fontSize: 13, color: S.muted }}>{t.split(":").map((part, j) => j === 0 ? <span key={j}>{part}: </span> : <strong key={j} style={{ color: S.navy }}>{part}</strong>)}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section ref={sCTA.ref} style={{ background: S.navyDark, padding: "96px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 384, height: 384, background: S.red, filter: "blur(120px)", opacity: 0.08, borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 384, height: 384, background: S.red, filter: "blur(120px)", opacity: 0.08, borderRadius: "50%", pointerEvents: "none" }} />

        <div style={{
          maxWidth: 800, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1,
          opacity: sCTA.v ? 1 : 0, transform: sCTA.v ? "none" : "translateY(24px)",
          transition: "all 0.7s ease",
        }}>
          <h2 className="font-jakarta" style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, color: "white", marginBottom: 20, lineHeight: 1.2 }}>
            Siap Mempercepat<br />Pertumbuhan Bisnis Anda?
          </h2>
          <p style={{ color: S.onPrimaryContainer, fontSize: 18, lineHeight: 1.65, marginBottom: 48, maxWidth: 560, margin: "0 auto 48px" }}>
            Mari diskusikan proyek impian Anda. Kami siap membantu Anda mencapai level berikutnya dengan teknologi yang tepat.
          </p>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
            <a href="https://wa.me/6285117758656?text=Halo, saya ingin konsultasi gratis"
              target="_blank" rel="noopener noreferrer"
              style={{
                background: S.red, color: "white", padding: "18px 40px",
                borderRadius: 8, fontSize: 18, fontWeight: 700,
                boxShadow: "0 8px 32px rgba(187,0,39,0.3)",
                display: "inline-block",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = S.redHover)}
              onMouseLeave={e => (e.currentTarget.style.background = S.red)}
            >Konsultasi Gratis Sekarang</a>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2 }}>
              <span style={{ fontSize: 11, color: S.onPrimaryContainer, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>WhatsApp Admin</span>
              <span style={{ fontWeight: 700, color: "white", fontSize: 16 }}>+62 851-1775-8656</span>
            </div>
          </div>

          <div style={{ marginTop: 64, paddingTop: 32, borderTop: "1px solid rgba(115,133,163,0.15)", display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" }}>
            {[
              ["tumbuhbersamadigital@gmail.com"],
              ["Kebon Jeruk, Jakarta Barat"],
              ["Senin – Sabtu, 09.00–18.00"],
            ].map(([text]) => (
              <span key={text} style={{ fontSize: 14, color: S.onPrimaryContainer }}>{text}</span>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-grid > div:last-child { display: none; }
          .featured-grid { grid-template-columns: 1fr !important; }
          .ai-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .portfolio-grid { grid-template-columns: 1fr !important; }
          .steps-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .steps-connector { display: none !important; }
        }
        @media (max-width: 480px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
        }
        .portfolio-card:hover .portfolio-overlay { opacity: 1 !important; }
      `}</style>
    </div>
  );
}
