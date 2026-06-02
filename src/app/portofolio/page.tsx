"use client";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import WebMockup from "@/components/WebMockup";

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, v };
}

const S = { navy: "#101c2e", navyDark: "#081c35", red: "#bb0027", bg: "#f9f9ff", surface: "#ffffff", lightSection: "#F5F6F7", border: "#E3E6EA", muted: "#5D6877" };

const projects = [
  { name: "Joudah Group", type: "Corporate Website & Branding", url: "joudahgroup.com", tags: ["Website", "Company Profile"], year: "2025", mockup: { layout: "corporate" as const, accentColor: "#1a3a5c", bgColor: "#f8f8f6", headline: "Joudah Group", sub: "Trusted Since 1995", navItems: ["Home","About","Services","Contact"] } },
  { name: "Solusi Optima Indonesia", type: "Custom Management System", url: "solusi-optima.id", tags: ["Website", "Custom System"], year: "2025", mockup: { layout: "platform" as const, accentColor: "#0d7377", bgColor: "#f5f9f9", headline: "Solusi Optima", sub: "Management Dashboard" } },
  { name: "KSPM Mercu Buana", type: "Website Organisasi", url: "kspmmercubuana.or.id", tags: ["Website", "Organisasi"], year: "2025", mockup: { layout: "edu" as const, accentColor: "#2563eb", bgColor: "#f0f4ff", headline: "KSPM Mercu Buana", sub: "Investasi Masa Depan" } },
  { name: "Pintu Acara", type: "Event Booking Platform", url: "pintuacara.com", tags: ["Platform", "Custom System"], year: "2025", mockup: { layout: "event" as const, accentColor: "#7c3aed", bgColor: "#faf7ff", headline: "Pintu Acara", sub: "Temukan event terbaik" } },
  { name: "Sahamara", type: "Platform Data Saham", url: "sahamara.com", tags: ["Platform", "Data"], year: "2025", mockup: { layout: "finance" as const, accentColor: "#22c55e", bgColor: "#0f1117", headline: "Sahamara", sub: "Platform Data Saham" } },
  { name: "Noorly Digital", type: "Platform Digital Publishing", url: "noorly.digital", tags: ["Platform", "Publishing"], year: "2026", mockup: { layout: "media" as const, accentColor: "#f59e0b", bgColor: "#fffbf0", headline: "Noorly Digital", sub: "Digital Publishing" } },
];

export default function PortofolioPage() {
  const r1 = useInView();
  const r2 = useInView();

  return (
    <div style={{ background: S.bg }}>
      {/* Hero */}
      <section style={{ background: S.surface, padding: "80px 24px 72px", borderBottom: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="growth-line" />
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: S.red, marginBottom: 16 }}>Hasil Kerja Kami</p>
          <h1 className="font-jakarta" style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: S.navy, marginBottom: 16 }}>
            Portfolio Pekerjaan Kami.
          </h1>
          <p style={{ color: S.muted, fontSize: 18, maxWidth: 500, lineHeight: 1.65 }}>
            Website dan platform yang telah kami bangun dan kini live di internet.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section ref={r1.ref} style={{ padding: "80px 24px", background: S.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 12, marginBottom: 40, flexWrap: "wrap" }}>
            <span style={{ padding: "8px 20px", borderRadius: 100, border: `1px solid ${S.red}`, color: S.red, fontWeight: 600, fontSize: 14 }}>Semua</span>
            {["Website", "Platform", "AI Automation"].map(t => (
              <span key={t} style={{ padding: "8px 20px", borderRadius: 100, border: `1px solid ${S.border}`, color: S.muted, fontWeight: 500, fontSize: 14, cursor: "pointer" }}>{t}</span>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="portfolio-grid">
            {projects.map((p, i) => (
              <a key={i} href={`https://${p.url}`} target="_blank" rel="noopener noreferrer"
                className="portfolio-card"
                style={{
                  display: "block",
                  opacity: r1.v ? 1 : 0, transform: r1.v ? "none" : "translateY(20px)",
                  transition: `all 0.5s ease ${i * 0.07}s`,
                }}>
                <div style={{ borderRadius: 12, overflow: "hidden", marginBottom: 20, border: `1px solid ${S.border}`, position: "relative" }}>
                  <WebMockup url={p.url} {...p.mockup} />
                  <div className="porto-overlay" style={{ position: "absolute", inset: 0, background: "rgba(187,0,39,0.07)", opacity: 0, display: "flex", alignItems: "center", justifyContent: "center", transition: "opacity 0.3s" }}>
                    <span style={{ background: S.surface, color: S.navy, padding: "8px 18px", borderRadius: 8, fontWeight: 700, fontSize: 14 }}>View Project</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontSize: 11, color: S.muted, border: `1px solid ${S.border}`, padding: "2px 10px", borderRadius: 100, fontWeight: 500 }}>{t}</span>
                  ))}
                  <span style={{ fontSize: 11, color: "#ccc", marginLeft: "auto" }}>{p.year}</span>
                </div>
                <h3 className="font-jakarta" style={{ fontSize: 18, fontWeight: 600, color: S.navy, marginBottom: 6 }}>{p.name}</h3>
                <p style={{ fontSize: 14, color: S.muted, marginBottom: 12 }}>{p.type}</p>
                <span style={{ color: S.red, fontWeight: 700, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 4 }}>
                  Lihat Project <ArrowUpRight size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={r2.ref} style={{ padding: "80px 24px 100px", background: S.navyDark, textAlign: "center" }}>
        <div style={{
          maxWidth: 560, margin: "0 auto",
          opacity: r2.v ? 1 : 0, transform: r2.v ? "none" : "translateY(24px)",
          transition: "all 0.6s ease",
        }}>
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: S.red, marginBottom: 16 }}>Giliran Anda</p>
          <h2 className="font-jakarta" style={{ fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 700, color: "white", lineHeight: 1.2, marginBottom: 16 }}>
            Proyek Anda bisa jadi<br />yang berikutnya.
          </h2>
          <p style={{ color: "#7385a3", fontSize: 16, lineHeight: 1.7, marginBottom: 36 }}>Konsultasi gratis, tanpa komitmen. Ceritakan kebutuhan bisnis Anda.</p>
          <a href="https://wa.me/6285117758656?text=Halo, saya ingin diskusi project" target="_blank" rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: S.red, color: "white", padding: "16px 36px",
              borderRadius: 8, fontSize: 16, fontWeight: 700,
              boxShadow: "0 8px 32px rgba(187,0,39,0.25)",
            }}>Mulai Diskusi <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) { .portfolio-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 1024px) { .portfolio-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        .portfolio-card:hover .porto-overlay { opacity: 1 !important; }
      `}</style>
    </div>
  );
}
