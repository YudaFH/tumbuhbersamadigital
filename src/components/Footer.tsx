"use client";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#081c35", color: "#7385a3", paddingTop: 80, paddingBottom: 0 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, paddingBottom: 64 }} className="footer-grid">
          <div>
            <Image src="/logo.png" alt="CV Tumbuh Bersama Digital" width={160} height={48}
              style={{ height: 38, width: "auto", objectFit: "contain", marginBottom: 20, filter: "brightness(0) invert(1)" }} />
            <p style={{ fontSize: 15, lineHeight: 1.7, maxWidth: 320, marginBottom: 28 }}>
              Digital agency yang berfokus pada kualitas desain dan skalabilitas teknologi untuk bisnis yang sedang berkembang.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a href="mailto:tumbuhbersamadigital@gmail.com" style={{ display: "flex", alignItems: "center", gap: 10, color: "#7385a3", fontSize: 14 }}>
                <Mail size={15} /> tumbuhbersamadigital@gmail.com
              </a>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14 }}>
                <MapPin size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                Jl. Z No.16A, Kebon Jeruk, Jakarta Barat 11560
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
                <Clock size={15} /> Senin – Sabtu, 09.00 – 18.00 WIB
              </div>
            </div>
          </div>

          <div>
            <h5 style={{ color: "white", fontWeight: 700, fontSize: 15, marginBottom: 24, fontFamily: "var(--font-jakarta, sans-serif)" }}>Layanan</h5>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
              {["Website Profesional", "Chatbot AI", "Video AI", "Custom System"].map(item => (
                <li key={item}>
                  <Link href="/layanan" style={{ fontSize: 14, transition: "color 0.2s" }}
                    onMouseEnter={() => {}} onMouseLeave={() => {}}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 style={{ color: "white", fontWeight: 700, fontSize: 15, marginBottom: 24, fontFamily: "var(--font-jakarta, sans-serif)" }}>Perusahaan</h5>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
              {[["Beranda", "/"], ["Portofolio", "/portofolio"], ["Layanan & Harga", "/layanan"], ["Kontak", "/kontak"]].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} style={{ fontSize: 14 }}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: "1px solid rgba(115,133,163,0.15)",
          padding: "24px 0",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 12,
        }}>
          <p style={{ fontSize: 13 }}>© 2026 CV Tumbuh Bersama Digital. NIB: 2604260016465</p>
          <div style={{ display: "flex", gap: 24 }}>
            <span style={{ fontSize: 13 }}>Website · Chatbot AI · Video AI · Custom System</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
