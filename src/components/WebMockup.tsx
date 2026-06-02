interface WebMockupProps {
  url: string;
  accentColor: string;
  bgColor: string;
  headline: string;
  sub: string;
  navItems?: string[];
  layout?: "corporate" | "platform" | "finance" | "event" | "edu" | "media";
}

export default function WebMockup({ url, accentColor, bgColor, headline, sub, navItems = [], layout = "corporate" }: WebMockupProps) {
  return (
    <div style={{ width: "100%", aspectRatio: "16/9", background: bgColor, borderRadius: 8, overflow: "hidden", fontFamily: "system-ui, sans-serif", userSelect: "none" }}>
      {/* Browser chrome */}
      <div style={{ background: "#f0f0f0", height: 28, display: "flex", alignItems: "center", padding: "0 10px", gap: 6, borderBottom: "1px solid #ddd" }}>
        <div style={{ display: "flex", gap: 5 }}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#FF5F57", display: "block" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#FFBD2E", display: "block" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#28CA41", display: "block" }} />
        </div>
        <div style={{ flex: 1, background: "white", borderRadius: 4, height: 16, display: "flex", alignItems: "center", padding: "0 8px", marginLeft: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", marginRight: 4, flexShrink: 0 }} />
          <span style={{ fontSize: 8, color: "#888", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{url}</span>
        </div>
      </div>

      {/* Website content */}
      <div style={{ height: "calc(100% - 28px)", overflow: "hidden" }}>
        {layout === "corporate" && <CorporateLayout accentColor={accentColor} bgColor={bgColor} headline={headline} sub={sub} navItems={navItems} />}
        {layout === "platform" && <PlatformLayout accentColor={accentColor} bgColor={bgColor} headline={headline} sub={sub} />}
        {layout === "finance" && <FinanceLayout accentColor={accentColor} bgColor={bgColor} headline={headline} sub={sub} />}
        {layout === "event" && <EventLayout accentColor={accentColor} bgColor={bgColor} headline={headline} sub={sub} />}
        {layout === "edu" && <EduLayout accentColor={accentColor} bgColor={bgColor} headline={headline} sub={sub} />}
        {layout === "media" && <MediaLayout accentColor={accentColor} bgColor={bgColor} headline={headline} sub={sub} />}
      </div>
    </div>
  );
}

function CorporateLayout({ accentColor, bgColor, headline, sub, navItems }: any) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Nav */}
      <div style={{ background: "white", padding: "8px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", flexShrink: 0 }}>
        <div style={{ width: 50, height: 8, background: accentColor, borderRadius: 2 }} />
        <div style={{ display: "flex", gap: 12 }}>
          {(navItems.length > 0 ? navItems : ["Home", "About", "Services", "Contact"]).slice(0, 4).map((n: string) => (
            <div key={n} style={{ width: n.length * 5, height: 5, background: "#ddd", borderRadius: 2 }} />
          ))}
          <div style={{ width: 32, height: 14, background: accentColor, borderRadius: 3 }} />
        </div>
      </div>
      {/* Hero */}
      <div style={{ flex: 1, background: `linear-gradient(135deg, ${bgColor} 0%, ${accentColor}18 100%)`, display: "flex", alignItems: "center", padding: "12px 16px", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ width: 8, height: 2, background: accentColor, marginBottom: 5 }} />
          <div style={{ fontSize: 10, fontWeight: 700, color: "#111", lineHeight: 1.3, marginBottom: 6, maxWidth: 120 }}>{headline}</div>
          <div style={{ fontSize: 7, color: "#888", lineHeight: 1.4, maxWidth: 110, marginBottom: 8 }}>{sub}</div>
          <div style={{ display: "flex", gap: 6 }}>
            <div style={{ background: accentColor, borderRadius: 3, padding: "3px 8px" }}>
              <div style={{ width: 24, height: 4, background: "white", borderRadius: 1 }} />
            </div>
            <div style={{ border: `1px solid #ccc`, borderRadius: 3, padding: "3px 8px" }}>
              <div style={{ width: 20, height: 4, background: "#ccc", borderRadius: 1 }} />
            </div>
          </div>
        </div>
        <div style={{ width: "40%", aspectRatio: "4/3", background: `${accentColor}20`, borderRadius: 6, overflow: "hidden", flexShrink: 0 }}>
          <div style={{ height: "35%", background: `${accentColor}30` }} />
          <div style={{ padding: 6 }}>
            <div style={{ height: 4, background: "#ddd", borderRadius: 2, marginBottom: 4 }} />
            <div style={{ height: 4, background: "#eee", borderRadius: 2, width: "80%" }} />
          </div>
        </div>
      </div>
      {/* Services strip */}
      <div style={{ background: "white", padding: "6px 16px", display: "flex", gap: 8, flexShrink: 0 }}>
        {[1, 2, 3].map(n => (
          <div key={n} style={{ flex: 1, background: "#f8f8f8", borderRadius: 4, padding: "5px 6px", border: "1px solid #eee" }}>
            <div style={{ width: 12, height: 12, background: `${accentColor}20`, borderRadius: 2, marginBottom: 3 }} />
            <div style={{ height: 3, background: "#ddd", borderRadius: 1, marginBottom: 2 }} />
            <div style={{ height: 3, background: "#eee", borderRadius: 1, width: "70%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function PlatformLayout({ accentColor, bgColor, headline, sub }: any) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ background: accentColor, padding: "8px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <div style={{ width: 50, height: 7, background: "white", borderRadius: 2, opacity: 0.9 }} />
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ width: 20, height: 14, background: "rgba(255,255,255,0.2)", borderRadius: 3 }} />
          <div style={{ width: 14, height: 14, background: "rgba(255,255,255,0.25)", borderRadius: "50%" }} />
        </div>
      </div>
      <div style={{ flex: 1, background: "#f5f5f5", display: "grid", gridTemplateColumns: "60px 1fr", overflow: "hidden" }}>
        <div style={{ background: "#1a1a2e", padding: "12px 8px", display: "flex", flexDirection: "column", gap: 8 }}>
          {[1,2,3,4,5].map(n => (
            <div key={n} style={{ height: 6, background: n === 1 ? accentColor : "rgba(255,255,255,0.15)", borderRadius: 2 }} />
          ))}
        </div>
        <div style={{ padding: "10px 12px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 }}>
            {[1,2].map(n => (
              <div key={n} style={{ background: "white", borderRadius: 6, padding: "8px", border: "1px solid #eee" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: accentColor, marginBottom: 2 }}>{n === 1 ? "1.2K" : "98%"}</div>
                <div style={{ height: 3, background: "#eee", borderRadius: 1, width: "70%" }} />
              </div>
            ))}
          </div>
          <div style={{ background: "white", borderRadius: 6, padding: "8px", border: "1px solid #eee" }}>
            <div style={{ height: 3, background: "#ddd", borderRadius: 1, marginBottom: 6, width: "60%" }} />
            {[90, 65, 80, 45].map((w, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <div style={{ width: 20, height: 3, background: "#eee", borderRadius: 1 }} />
                <div style={{ flex: 1, height: 5, background: "#f0f0f0", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ width: `${w}%`, height: "100%", background: accentColor, opacity: 0.7 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FinanceLayout({ accentColor, bgColor, headline, sub }: any) {
  const bars = [60, 45, 75, 55, 80, 65, 90, 70, 50, 85, 60, 95];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#0f1117" }}>
      <div style={{ background: "#1a1d27", padding: "8px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0, borderBottom: "1px solid #2a2d3a" }}>
        <div style={{ width: 55, height: 7, background: accentColor, borderRadius: 2 }} />
        <div style={{ display: "flex", gap: 10 }}>
          {["IHSG", "IDR", "BTC"].map(t => (
            <div key={t} style={{ fontSize: 7, color: "#aaa" }}>{t}</div>
          ))}
          <div style={{ width: 20, height: 14, background: "#2a2d3a", borderRadius: 3 }} />
        </div>
      </div>
      <div style={{ flex: 1, padding: "8px 12px", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "white" }}>BBRI</div>
            <div style={{ fontSize: 8, color: accentColor }}>+2.34%</div>
          </div>
          <div style={{ fontSize: 12, color: "white", fontWeight: 700 }}>4,820</div>
        </div>
        {/* Chart bars */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 50, marginBottom: 6 }}>
          {bars.map((h, i) => (
            <div key={i} style={{ flex: 1, height: `${h}%`, background: h > 70 ? accentColor : `${accentColor}60`, borderRadius: "1px 1px 0 0" }} />
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 5 }}>
          {[["Volume", "45.2M"], ["High", "4,850"], ["Low", "4,790"]].map(([l, v]) => (
            <div key={l} style={{ background: "#1a1d27", borderRadius: 4, padding: "5px 6px", border: "1px solid #2a2d3a" }}>
              <div style={{ fontSize: 6, color: "#666", marginBottom: 2 }}>{l}</div>
              <div style={{ fontSize: 8, color: "white", fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EventLayout({ accentColor, bgColor, headline, sub }: any) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "white", padding: "8px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", flexShrink: 0 }}>
        <div style={{ width: 45, height: 7, background: accentColor, borderRadius: 2 }} />
        <div style={{ display: "flex", gap: 8 }}>
          {["Jelajah", "Event", "Organizer"].map(t => (
            <div key={t} style={{ fontSize: 7, color: "#888" }}>{t}</div>
          ))}
          <div style={{ background: accentColor, borderRadius: 10, padding: "2px 8px" }}>
            <div style={{ height: 5, width: 20, background: "white", borderRadius: 1 }} />
          </div>
        </div>
      </div>
      <div style={{ background: `linear-gradient(135deg, ${accentColor}ee, ${accentColor}aa)`, padding: "10px 16px", flexShrink: 0 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "white", marginBottom: 3 }}>{headline}</div>
        <div style={{ fontSize: 7, color: "rgba(255,255,255,0.8)", marginBottom: 6 }}>{sub}</div>
        <div style={{ background: "white", borderRadius: 4, padding: "4px 8px", display: "inline-block" }}>
          <div style={{ height: 5, width: 40, background: accentColor, borderRadius: 1 }} />
        </div>
      </div>
      <div style={{ flex: 1, background: "#f9f9f9", padding: "8px 12px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, overflow: "hidden" }}>
        {[1,2,3,4].map(n => (
          <div key={n} style={{ background: "white", borderRadius: 6, overflow: "hidden", border: "1px solid #eee" }}>
            <div style={{ height: 30, background: `${accentColor}${n % 2 === 0 ? "30" : "20"}` }} />
            <div style={{ padding: "5px 6px" }}>
              <div style={{ height: 4, background: "#ddd", borderRadius: 1, marginBottom: 3 }} />
              <div style={{ height: 3, background: "#eee", borderRadius: 1, width: "70%", marginBottom: 4 }} />
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ fontSize: 7, color: accentColor, fontWeight: 700 }}>Rp 125K</div>
                <div style={{ height: 10, width: 28, background: accentColor, borderRadius: 10 }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EduLayout({ accentColor, bgColor, headline, sub }: any) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ background: accentColor, padding: "8px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <div style={{ width: 55, height: 7, background: "white", borderRadius: 2, opacity: 0.9 }} />
        <div style={{ display: "flex", gap: 10 }}>
          {["Beranda", "Tentang", "Program", "Kontak"].map(t => (
            <div key={t} style={{ fontSize: 6, color: "rgba(255,255,255,0.8)" }}>{t}</div>
          ))}
        </div>
      </div>
      <div style={{ background: `linear-gradient(180deg, ${accentColor}18 0%, white 60%)`, padding: "14px 16px 8px", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            <div style={{ width: 8, height: 2, background: accentColor, marginBottom: 4 }} />
            <div style={{ fontSize: 10, fontWeight: 700, color: "#111", marginBottom: 4, lineHeight: 1.3 }}>{headline}</div>
            <div style={{ fontSize: 7, color: "#888", marginBottom: 8, lineHeight: 1.4 }}>{sub}</div>
            <div style={{ background: accentColor, borderRadius: 3, padding: "3px 10px", display: "inline-block" }}>
              <div style={{ height: 5, width: 28, background: "white", borderRadius: 1 }} />
            </div>
          </div>
          <div style={{ width: 70, height: 60, background: `${accentColor}20`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <div style={{ width: 40, height: 40, background: `${accentColor}40`, borderRadius: "50%" }} />
          </div>
        </div>
      </div>
      <div style={{ flex: 1, background: "white", padding: "6px 12px", display: "flex", gap: 6, overflow: "hidden" }}>
        {[1, 2, 3].map(n => (
          <div key={n} style={{ flex: 1, background: "#f8f8f8", borderRadius: 6, padding: "6px", border: "1px solid #eee" }}>
            <div style={{ width: 16, height: 16, borderRadius: 4, background: `${accentColor}25`, marginBottom: 4 }} />
            <div style={{ height: 4, background: "#ddd", borderRadius: 1, marginBottom: 3 }} />
            <div style={{ height: 3, background: "#eee", borderRadius: 1, width: "80%", marginBottom: 2 }} />
            <div style={{ height: 3, background: "#eee", borderRadius: 1, width: "60%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function MediaLayout({ accentColor, bgColor, headline, sub }: any) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "white", padding: "8px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", flexShrink: 0 }}>
        <div style={{ width: 55, height: 7, background: accentColor, borderRadius: 2 }} />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {["Tech", "Bisnis", "Desain", "Karir"].map(t => (
            <div key={t} style={{ fontSize: 7, color: "#888" }}>{t}</div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, background: "#f9f9f9", display: "grid", gridTemplateColumns: "2fr 1fr", gap: 0, overflow: "hidden" }}>
        <div style={{ padding: "8px 12px" }}>
          <div style={{ background: "white", borderRadius: 8, overflow: "hidden", marginBottom: 6, border: "1px solid #eee" }}>
            <div style={{ height: 50, background: `linear-gradient(135deg, ${accentColor}30, ${accentColor}60)` }} />
            <div style={{ padding: "6px 8px" }}>
              <div style={{ fontSize: 8, color: accentColor, fontWeight: 700, marginBottom: 3 }}>FEATURED</div>
              <div style={{ height: 4, background: "#222", borderRadius: 1, marginBottom: 3 }} />
              <div style={{ height: 3, background: "#ddd", borderRadius: 1, width: "80%" }} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 }}>
            {[1,2].map(n => (
              <div key={n} style={{ background: "white", borderRadius: 6, overflow: "hidden", border: "1px solid #eee" }}>
                <div style={{ height: 24, background: `${accentColor}${n % 2 === 0 ? "20" : "35"}` }} />
                <div style={{ padding: "4px 6px" }}>
                  <div style={{ height: 3, background: "#ddd", borderRadius: 1, marginBottom: 2 }} />
                  <div style={{ height: 3, background: "#eee", borderRadius: 1, width: "70%" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: "white", borderLeft: "1px solid #eee", padding: "8px" }}>
          <div style={{ fontSize: 7, color: "#999", fontWeight: 700, marginBottom: 6, letterSpacing: "0.05em" }}>TRENDING</div>
          {[1,2,3,4].map(n => (
            <div key={n} style={{ marginBottom: 8, paddingBottom: 8, borderBottom: "1px solid #f5f5f5" }}>
              <div style={{ height: 3, background: "#ddd", borderRadius: 1, marginBottom: 2 }} />
              <div style={{ height: 3, background: "#eee", borderRadius: 1, width: "80%" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
