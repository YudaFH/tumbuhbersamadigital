"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header style={{
      position: "sticky", top: 0, width: "100%",
      background: "#ffffff", zIndex: 50,
      boxShadow: scrolled ? "0px 4px 20px rgba(7,27,52,0.07)" : "none",
      borderBottom: "1px solid #E3E6EA",
      transition: "box-shadow 0.3s ease",
    }}>
      <nav style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        height: 80, padding: "0 24px", maxWidth: 1200, margin: "0 auto",
      }}>
        <Link href="/">
          <Image
            src="/logo.png"
            alt="CV Tumbuh Bersama Digital"
            width={160} height={48}
            style={{ height: 38, width: "auto", objectFit: "contain" }}
            priority
          />
        </Link>

        {/* Desktop */}
        <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div style={{ display: "flex", gap: 28 }}>
            {links.map((l) => (
              <Link key={l.href} href={l.href} style={{
                fontFamily: "var(--font-inter, Inter, sans-serif)",
                fontSize: 15, fontWeight: 500,
                color: pathname === l.href ? "#bb0027" : "#44474d",
                borderBottom: pathname === l.href ? "2px solid #bb0027" : "2px solid transparent",
                paddingBottom: 2,
                transition: "color 0.2s",
              }}>{l.label}</Link>
            ))}
          </div>
          <a
            href="https://wa.me/6285117758656?text=Halo, saya ingin konsultasi gratis"
            target="_blank" rel="noopener noreferrer"
            style={{
              background: "#bb0027", color: "white",
              padding: "12px 24px", borderRadius: 8,
              fontSize: 15, fontWeight: 700,
              transition: "background 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#A70C25")}
            onMouseLeave={e => (e.currentTarget.style.background = "#bb0027")}
          >Konsultasi Gratis</a>
        </div>

        {/* Mobile toggle */}
        <button className="nav-mobile" onClick={() => setOpen(!open)}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#101c2e", padding: 4 }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div style={{ background: "white", borderTop: "1px solid #E3E6EA", padding: "16px 24px 24px" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display: "block", padding: "14px 0",
              color: pathname === l.href ? "#bb0027" : "#101c2e",
              fontSize: 16, fontWeight: 500,
              borderBottom: "1px solid #f0f0f0",
            }}>{l.label}</Link>
          ))}
          <a href="https://wa.me/6285117758656" target="_blank" rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            style={{
              display: "block", marginTop: 16,
              background: "#bb0027", color: "white",
              padding: "14px", textAlign: "center",
              borderRadius: 8, fontWeight: 700, fontSize: 16,
            }}>Konsultasi Gratis</a>
        </div>
      )}

      <style>{`
        .nav-desktop { display: flex !important; }
        .nav-mobile { display: none !important; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: block !important; }
        }
      `}</style>
    </header>
  );
}
