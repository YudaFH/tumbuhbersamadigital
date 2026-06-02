"use client";
import { useState } from "react";
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";

const S = { navy: "#101c2e", navyDark: "#081c35", red: "#bb0027", redHover: "#A70C25", bg: "#f9f9ff", surface: "#ffffff", lightSection: "#F5F6F7", border: "#E3E6EA", muted: "#5D6877" };

export default function KontakPage() {
  const [form, setForm] = useState({ nama: "", email: "", bisnis: "", paket: "", pesan: "" });
  const [focused, setFocused] = useState("");

  const handleWA = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo CV Tumbuh Bersama Digital!\n\nNama: ${form.nama}\nEmail: ${form.email}\nBisnis: ${form.bisnis}\nPaket Diminati: ${form.paket}\n\nKebutuhan:\n${form.pesan}`;
    window.open(`https://wa.me/6285117758656?text=${encodeURIComponent(text)}`, "_blank");
  };

  const inputStyle = (name: string) => ({
    width: "100%", background: S.surface,
    border: `1px solid ${focused === name ? S.red : S.border}`,
    outline: focused === name ? `2px solid rgba(187,0,39,0.15)` : "none",
    outlineOffset: 1,
    color: S.navy, padding: "13px 16px", fontSize: 15, borderRadius: 8,
    fontFamily: "inherit", transition: "border-color 0.2s",
  });

  return (
    <div style={{ background: S.bg }}>
      {/* Hero */}
      <section style={{ background: S.surface, padding: "80px 24px 72px", borderBottom: `1px solid ${S.border}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <span className="growth-line" />
          <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: S.red, marginBottom: 16 }}>Hubungi Kami</p>
          <h1 className="font-jakarta" style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: S.navy, marginBottom: 16 }}>
            Mulai Proyek Anda
          </h1>
          <p style={{ color: S.muted, fontSize: 18, maxWidth: 500, lineHeight: 1.65 }}>
            Konsultasi awal gratis — ceritakan kebutuhan bisnis Anda dan kami siapkan rekomendasi paket terbaik.
          </p>
        </div>
      </section>

      {/* Main */}
      <section style={{ padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 380px", gap: 48, alignItems: "flex-start" }} className="kontak-grid">

          {/* Form */}
          <div style={{ background: S.surface, borderRadius: 16, border: `1px solid ${S.border}`, padding: "40px 36px" }}>
            <h2 className="font-jakarta" style={{ fontSize: 22, fontWeight: 700, color: S.navy, marginBottom: 28 }}>Kirim Pesan via WhatsApp</h2>
            <form onSubmit={handleWA} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="form-row">
                {[
                  { key: "nama", label: "Nama Lengkap", placeholder: "Nama Anda", type: "text" },
                  { key: "email", label: "Email", placeholder: "email@bisnis.com", type: "email" },
                ].map((f) => (
                  <div key={f.key}>
                    <label style={{ display: "block", fontSize: 13, color: S.navy, fontWeight: 600, marginBottom: 8 }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} required
                      value={(form as Record<string, string>)[f.key]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      onFocus={() => setFocused(f.key)} onBlur={() => setFocused("")}
                      style={inputStyle(f.key)} />
                  </div>
                ))}
              </div>

              {[
                { key: "bisnis", label: "Nama Bisnis / Brand", placeholder: "Nama usaha atau perusahaan Anda", type: "text" },
              ].map((f) => (
                <div key={f.key}>
                  <label style={{ display: "block", fontSize: 13, color: S.navy, fontWeight: 600, marginBottom: 8 }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} required
                    value={(form as Record<string, string>)[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    onFocus={() => setFocused(f.key)} onBlur={() => setFocused("")}
                    style={inputStyle(f.key)} />
                </div>
              ))}

              <div>
                <label style={{ display: "block", fontSize: 13, color: S.navy, fontWeight: 600, marginBottom: 8 }}>Paket yang Diminati</label>
                <select value={form.paket} onChange={(e) => setForm({ ...form, paket: e.target.value })}
                  onFocus={() => setFocused("paket")} onBlur={() => setFocused("")}
                  style={{ ...inputStyle("paket"), appearance: "none" }}>
                  <option value="">Pilih paket (opsional)</option>
                  <option>Starter – Rp1.250.000</option>
                  <option>Basic – Rp2.000.000</option>
                  <option>Business – Rp4.000.000</option>
                  <option>Pro – Rp8.000.000</option>
                  <option>Custom System – Mulai Rp15 jt</option>
                  <option>Chatbot AI</option>
                  <option>Video AI</option>
                  <option>Belum tahu, ingin konsultasi</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 13, color: S.navy, fontWeight: 600, marginBottom: 8 }}>Ceritakan Kebutuhan Anda</label>
                <textarea placeholder="Apa yang ingin Anda bangun? Sebutkan fitur penting, referensi desain, atau target audience Anda..."
                  required rows={5} value={form.pesan}
                  onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                  onFocus={() => setFocused("pesan")} onBlur={() => setFocused("")}
                  style={{ ...inputStyle("pesan"), resize: "vertical" }} />
              </div>

              <button type="submit" style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10,
                background: S.red, color: "white", padding: "16px 28px",
                fontSize: 16, fontWeight: 700, border: "none", borderRadius: 8, cursor: "pointer",
                boxShadow: "0 4px 16px rgba(187,0,39,0.2)",
              }}
                onMouseEnter={e => (e.currentTarget.style.background = S.redHover)}
                onMouseLeave={e => (e.currentTarget.style.background = S.red)}
              >Kirim via WhatsApp <ArrowUpRight size={18} /></button>
              <p style={{ color: "#bbb", fontSize: 12 }}>Form ini akan membuka WhatsApp dengan pesan terisi otomatis.</p>
            </form>
          </div>

          {/* Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { icon: Phone, label: "WhatsApp", value: "+62 851-1775-8656", href: "https://wa.me/6285117758656" },
              { icon: Mail, label: "Email", value: "tumbuhbersamadigital@gmail.com", href: "mailto:tumbuhbersamadigital@gmail.com" },
              { icon: MapPin, label: "Alamat", value: "Jl. Z No.16A, Sukabumi Selatan, Kebon Jeruk, Jakarta Barat 11560", href: null },
              { icon: Clock, label: "Jam Operasional", value: "Senin – Sabtu, 09.00 – 18.00 WIB", href: null },
            ].map((c, i) => {
              const Icon = c.icon;
              const inner = (
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "20px", background: S.surface, borderRadius: 12, border: `1px solid ${S.border}`, transition: "border-color 0.2s" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(187,0,39,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={18} color={S.red} />
                  </div>
                  <div>
                    <p style={{ fontSize: 11, color: "#bbb", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 5 }}>{c.label}</p>
                    <p style={{ color: S.navy, fontSize: 14, lineHeight: 1.6 }}>{c.value}</p>
                  </div>
                </div>
              );
              return c.href
                ? <a key={i} href={c.href} target="_blank" rel="noopener noreferrer">{inner}</a>
                : <div key={i}>{inner}</div>;
            })}

            <div style={{ background: S.navy, borderRadius: 12, padding: "24px", marginTop: 4 }}>
              <p className="font-jakarta" style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 8 }}>Penawaran Berlaku</p>
              <p style={{ color: "#7385a3", fontSize: 14, lineHeight: 1.65 }}>
                30 hari sejak diterima. Perubahan scope dan fitur memerlukan penawaran tambahan.
              </p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { .kontak-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 480px) { .form-row { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
