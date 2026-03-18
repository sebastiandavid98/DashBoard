"use client";
import { ArrowUpRight } from "lucide-react";

const PersonAvatar = ({ bg, skin, hair }: { bg: string; skin: string; hair: string }) => (
  <svg width="42" height="42" viewBox="0 0 42 42">
    <circle cx="21" cy="21" r="21" fill={bg}/>
    <ellipse cx="21" cy="34" rx="10" ry="7" fill={skin} opacity="0.9"/>
    <rect x="18" y="27" width="6" height="5" rx="2" fill={skin}/>
    <circle cx="21" cy="22" r="9" fill={skin}/>
    <ellipse cx="21" cy="14" rx="9" ry="6" fill={hair}/>
    <ellipse cx="21" cy="17" rx="9" ry="4" fill={hair}/>
    <circle cx="18" cy="22" r="1.3" fill="#2d1b0e"/>
    <circle cx="24" cy="22" r="1.3" fill="#2d1b0e"/>
    <circle cx="18.5" cy="21.5" r="0.4" fill="white"/>
    <circle cx="24.5" cy="21.5" r="0.4" fill="white"/>
    <path d="M18.5 25.5 Q21 27.5 23.5 25.5" stroke="#c0845a" strokeWidth="1" fill="none" strokeLinecap="round"/>
  </svg>
);

const avatars = [
  { bg: "#f59e0b", skin: "#FDDBB4", hair: "#3d1f00" },
  { bg: "#3b82f6", skin: "#F5CBA7", hair: "#1a0a00" },
  { bg: "#10b981", skin: "#FDDBB4", hair: "#5c3317" },
  { bg: "#8b5cf6", skin: "#F0C27F", hair: "#2c1810" },
];

export default function MandatoryPayments() {
  return (
    <div style={{ background: "#fff", borderRadius: "20px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", padding: "20px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: "13px", color: "#1a1a2e" }}>Mandatory Payments</p>
          <p style={{ fontSize: "11px", color: "#9ca3af", marginTop: "2px" }}>Recent payments</p>
        </div>
        <button style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f5f7f6", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ArrowUpRight size={13} color="#9ca3af" />
        </button>
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        {avatars.map((a, i) => (
          <div key={i} style={{
            width: "42px", height: "42px", borderRadius: "50%",
            border: "2.5px solid white",
            marginLeft: i > 0 ? "-12px" : "0",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            zIndex: avatars.length - i,
            position: "relative", overflow: "hidden", flexShrink: 0,
          }}>
            <PersonAvatar bg={a.bg} skin={a.skin} hair={a.hair} />
          </div>
        ))}
        <div style={{
          width: "42px", height: "42px", borderRadius: "50%",
          background: "#1f8a5b",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "white", fontWeight: 700, fontSize: "12px",
          border: "2.5px solid white", marginLeft: "-12px",
          boxShadow: "0 4px 12px rgba(31,138,91,0.35)",
          position: "relative", zIndex: 0, flexShrink: 0,
        }}>+2</div>
      </div>
    </div>
  );
}
