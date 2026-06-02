"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Monitor, Bot, Video, Settings } from "lucide-react";

function useInView(t = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: t });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [t]);
  return { ref, v };
}

const S = { navy: "#101c2e", navyDark: "#081c35", red: "#bb0027", redHover: "#A70C25", bg: "#f9f9ff", surface: "#ffffff", lightSection: "#F5F6F7", border: "#E3E6EA", muted: "#5D6877", onVariant: "#44474d" };

const packages = [
  { name: "Starter", price: "1.250.000", original: "1.500.000", desc: "Profil sederhana atau promosi satu halaman.", features: ["Landing page 1 halaman", "Template profesional", "Tombol WhatsApp aktif", "1 revisi minor"], highlight: false },
  { name: "Basic", price: "2.000.000", original: "2.500.000", desc: "UMKM, komunitas, atau usaha jasa.", features: ["Website 3–5 halaman", "Form kontak & Maps", "SEO dasar", "1 revisi desain"], highlight: false },
  { name: "Business", price: "4.000.000", original: "5.000.000", desc: "Untuk bisnis aktif yang butuh tampilan khas.", features: ["Website 5–10 halaman", "Desain identitas brand", "CMS edit konten", "Form kontak & galeri", "WhatsApp & Maps", "SEO on-page dasar", "Domain + hosting 1 tahun", "2 revisi desain"], highlight: true, badge: "Paling Banyak Dipilih" },
  { name: "Pro", price: "8.000.000", original: "10.000.000", desc: "Brand dengan pesanan atau transaksi online.", features: ["Hingga 15 halaman", "CMS & katalog produk", "Payment gateway*", "Analytics dasar", "Domain + hosting 1 tahun"], highlight: false },
  { name: "Custom System", price: "Mulai 15 jt", original: "Mulai 18 jt", desc: "Dashboard, booking, membership, atau integrasi.", features: ["Scope fitur khusus", "Integrasi API", "Dukungan prioritas 3 bulan", "Timeline proposal"], highlight: false },
];

const addons = [
  { label: "Domain + hosting (perpanjangan)", price: "Rp300.000 / tahun" },
  { label: "Domain .id / .co.id", price: "+Rp200.000" },
  { label: "Halaman tambahan", price: "Rp150.000 / halaman" },
  { label: "Desain logo", price: "Rp300.000" },
  { label: "Perawatan bulanan", price: "Rp250.000 / bulan" },
  { label: "Setup Google / Meta Ads", price: "Rp500.000" },
];

export default function LayananPage() {
  const r1 = useInView(); const r2 = useInView(); const r3 = useInView(); const r4 = useInView();

  return (
    <div style={{ background: S.bg }}>

      {/* Hero */}
      <section style={{ background: S.surface, padding: "80px 24px 72px", borderBottom: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="growth-line" />
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: S.red, marginBottom: 16 }}>Rate Card 2026</p>
          <h1 className="font-jakarta" style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: S.navy, marginBottom: 16 }}>
            Layanan & Harga
          </h1>
          <p style={{ color: S.muted, fontSize: 18, maxWidth: 520, lineHeight: 1.65 }}>
            Harga awal, menyesuaikan scope final. Domain .com dan hosting 1 tahun termasuk pada paket standar.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section ref={r1.ref} style={{ padding: "80px 24px", background: S.lightSection }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2 className="font-jakarta" style={{ fontSize: 22, fontWeight: 700, color: S.navy, marginBottom: 32 }}>Paket Website</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }} className="pkg-grid">
            {packages.map((pkg, i) => (
              <div key={i} style={{
                background: S.surface,
                border: pkg.highlight ? `2px solid ${S.red}` : `1px solid ${S.border}`,
                borderRadius: 12, padding: 28, position: "relative",
                boxShadow: pkg.highlight ? "0 12px 40px rgba(187,0,39,0.1)" : "none",
                opacity: r1.v ? 1 : 0, transform: r1.v ? "none" : "translateY(20px)",
                transition: `all 0.5s ease ${i * 0.08}s`,
              }}>
                {pkg.badge && (
                  <div style={{ position: "absolute", top: -1, left: 16, background: S.red, color: "white", fontSize: 10, fontWeight: 700, padding: "4px 12px", borderRadius: "0 0 8px 8px", letterSpacing: "0.06em" }}>{pkg.badge}</div>
                )}
                <div style={{ paddingTop: pkg.badge ? 20 : 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                    <Monitor size={15} color={S.red} />
                    <span className="font-jakarta" style={{ fontSize: 12, fontWeight: 700, color: S.red, letterSpacing: "0.08em", textTransform: "uppercase" }}>{pkg.name}</span>
                  </div>
                  <div className="font-jakarta" style={{ fontSize: "clamp(20px, 2vw, 26px)", fontWeight: 800, color: S.navy, marginBottom: 4 }}>Rp{pkg.price}</div>
                  <div style={{ fontSize: 12, color: "#bbb", textDecoration: "line-through", marginBottom: 12 }}>Rp{pkg.original}</div>
                  <p style={{ color: S.muted, fontSize: 13, lineHeight: 1.6, marginBottom: 18, minHeight: 40 }}>{pkg.desc}</p>
                  <div style={{ height: 1, background: S.border, marginBottom: 16 }} />
                  {pkg.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 9 }}>
                      <CheckCircle2 size={13} color={S.red} fill={S.red} strokeWidth={0} style={{ flexShrink: 0, marginTop: 1 }} />
                      <span style={{ fontSize: 13, color: S.onVariant, lineHeight: 1.45 }}>{f}</span>
                    </div>
                  ))}
                  <a href={`https://wa.me/6285117758656?text=Halo, saya tertarik dengan paket ${pkg.name}`}
                    target="_blank" rel="noopener noreferrer"
                    style={{
                      display: "block", textAlign: "center", marginTop: 20,
                      background: pkg.highlight ? S.red : "transparent",
                      color: pkg.highlight ? "white" : S.red,
                      border: `1px solid ${pkg.highlight ? S.red : S.border}`,
                      padding: "11px 16px", borderRadius: 8, fontSize: 13, fontWeight: 700,
                    }}>Pilih Paket</a>
                </div>
              </div>
            ))}
          </div>
          <p style={{ color: "#bbb", fontSize: 12, marginTop: 20, lineHeight: 1.7 }}>
            *Payment gateway, plugin berbayar, lisensi, dan layanan pihak ketiga tidak termasuk kecuali dinyatakan dalam penawaran final.
          </p>
        </div>
      </section>

      {/* AI Services */}
      <section ref={r2.ref} style={{ padding: "80px 24px", background: S.surface }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="growth-line" />
          <h2 className="font-jakarta" style={{ fontSize: 22, fontWeight: 700, color: S.navy, marginBottom: 8 }}>Layanan AI Tambahan</h2>
          <p style={{ color: S.muted, fontSize: 15, marginBottom: 36 }}>Solusi pelengkap untuk bisnis yang ingin lebih efisien.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }} className="ai-pkg-grid">
            {[
              { Icon: Bot, title: "Chatbot AI", sub: "Integrasi / Standalone", items: ["Integrasi langsung ke website", "Chatbot standalone dengan link khusus", "FAQ, katalog, dan respons otomatis", "Setup knowledge base bisnis"] },
              { Icon: Video, title: "Video AI", sub: "Promosi & Konten", items: ["Video promosi produk atau jasa", "Konten Reels / TikTok / iklan", "Voice over AI dan subtitle", "Penyesuaian gaya visual brand"] },
            ].map((s, i) => (
              <div key={i} className="card" style={{
                padding: 32,
                opacity: r2.v ? 1 : 0, transform: r2.v ? "none" : "translateY(20px)",
                transition: `all 0.5s ease ${i * 0.15}s`,
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 20 }}>
                  <div>
                    <p style={{ fontSize: 11, color: S.red, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>{s.sub}</p>
                    <h3 className="font-jakarta" style={{ fontSize: 22, fontWeight: 700, color: S.navy }}>{s.title}</h3>
                  </div>
                  <s.Icon size={28} color={S.navy} strokeWidth={1.5} />
                </div>
                {s.items.map((item, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                    <CheckCircle2 size={14} color={S.red} fill={S.red} strokeWidth={0} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span style={{ color: S.muted, fontSize: 14 }}>{item}</span>
                  </div>
                ))}
                <p style={{ color: "#bbb", fontSize: 13, marginTop: 16, fontStyle: "italic" }}>Harga sesuai scope kebutuhan</p>
                <a href="https://wa.me/6285117758656?text=Halo, saya ingin konsultasi scope layanan AI"
                  target="_blank" rel="noopener noreferrer"
                  style={{ color: S.red, fontWeight: 700, fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6, marginTop: 16 }}>
                  Konsultasi Scope <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section ref={r3.ref} style={{ padding: "80px 24px", background: S.lightSection }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="growth-line" />
          <h2 className="font-jakarta" style={{ fontSize: 22, fontWeight: 700, color: S.navy, marginBottom: 32 }}>Layanan Tambahan</h2>
          <div style={{ background: S.surface, borderRadius: 12, border: `1px solid ${S.border}`, overflow: "hidden" }}>
            {addons.map((a, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "18px 24px", borderBottom: i < addons.length - 1 ? `1px solid ${S.border}` : "none",
                opacity: r3.v ? 1 : 0, transform: r3.v ? "none" : "translateX(-12px)",
                transition: `all 0.4s ease ${i * 0.07}s`,
              }}>
                <span style={{ color: S.navy, fontSize: 15 }}>{a.label}</span>
                <span className="font-jakarta" style={{ color: S.red, fontSize: 14, fontWeight: 700, fontFamily: "monospace" }}>{a.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section ref={r4.ref} style={{ padding: "80px 24px 100px", background: S.surface }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="growth-line" />
          <h2 className="font-jakarta" style={{ fontSize: 22, fontWeight: 700, color: S.navy, marginBottom: 48 }}>Proses Pengerjaan</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32, position: "relative" }} className="steps-grid">
            <div style={{ position: "absolute", top: 48, left: "12.5%", right: "12.5%", height: 1, background: S.border, zIndex: 0 }} className="steps-line" />
            {[
              { n: "01", t: "Konsultasi", d: "Tujuan, referensi, fitur.", a: false },
              { n: "02", t: "Scope & DP", d: "Aset lengkap, DP 50%.", a: false },
              { n: "03", t: "Produksi", d: "Desain dan development.", a: false },
              { n: "04", t: "Website Live", d: "Pelunasan dan handover.", a: true },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
                opacity: r4.v ? 1 : 0, transform: r4.v ? "none" : "translateY(16px)",
                transition: `all 0.5s ease ${i * 0.12}s`,
              }}>
                <div style={{
                  width: 96, height: 96, borderRadius: "50%",
                  background: s.a ? S.red : S.surface,
                  border: `2px solid ${S.red}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 26, fontWeight: 800, color: s.a ? "white" : S.red,
                  fontFamily: "var(--font-jakarta)",
                  boxShadow: s.a ? `0 0 0 8px rgba(187,0,39,0.1)` : "0 2px 12px rgba(7,27,52,0.08)",
                  marginBottom: 20, zIndex: 1, position: "relative",
                }}>{s.n}</div>
                <h4 className="font-jakarta" style={{ fontSize: 16, fontWeight: 600, color: S.navy, marginBottom: 8 }}>{s.t}</h4>
                <p style={{ fontSize: 13, color: S.muted, lineHeight: 1.6 }}>{s.d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40, background: S.lightSection, borderRadius: 12, padding: "16px 24px", border: `1px solid ${S.border}`, display: "flex", gap: 32, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, color: S.muted }}>⏱ Starter/Basic: <strong style={{ color: S.navy }}>7–10 hari kerja</strong></span>
            <span style={{ fontSize: 13, color: S.muted }}>⏱ Business/Pro: <strong style={{ color: S.navy }}>10–15 hari kerja</strong></span>
            <span style={{ fontSize: 13, color: S.muted }}>📋 Penawaran berlaku <strong style={{ color: S.navy }}>30 hari</strong></span>
          </div>
        </div>

        <style>{`
          @media (max-width: 1024px) { .pkg-grid { grid-template-columns: repeat(3, 1fr) !important; } }
          @media (max-width: 768px) {
            .pkg-grid { grid-template-columns: repeat(2, 1fr) !important; }
            .ai-pkg-grid { grid-template-columns: 1fr !important; }
            .steps-grid { grid-template-columns: repeat(2, 1fr) !important; }
            .steps-line { display: none !important; }
          }
          @media (max-width: 480px) {
            .pkg-grid { grid-template-columns: 1fr !important; }
            .steps-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </div>
  );
}
