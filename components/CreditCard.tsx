"use client";
import { ArrowUpRight, TrendingUp } from "lucide-react";

const CardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="2" y="5" width="20" height="14" rx="3" stroke="#1f8a5b" strokeWidth="1.8"/>
    <path d="M2 10h20" stroke="#1f8a5b" strokeWidth="1.8"/>
    <rect x="5" y="13" width="5" height="3" rx="1" fill="#1f8a5b" opacity="0.5"/>
    <circle cx="17" cy="14.5" r="2" fill="#1f8a5b" opacity="0.3"/>
    <circle cx="19.5" cy="14.5" r="2" fill="#1f8a5b" opacity="0.55"/>
  </svg>
);

export default function CreditAmountCard() {
  return (
    <div style={{ background: "#fff", borderRadius: "20px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", padding: "20px" }}>
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "38px", height: "38px", borderRadius: "12px", background: "#e8f5ee", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <CardIcon />
          </div>
          <div>
            <p style={{ fontWeight: 700, fontSize: "13px", color: "#1a1a2e" }}>Amount of credit</p>
            <p style={{ fontSize: "11px", color: "#9ca3af", marginTop: "2px" }}>Total refund amount with fee</p>
          </div>
        </div>
        <button style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f5f7f6", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <ArrowUpRight size={13} color="#9ca3af" />
        </button>
      </div>

      {/* Big value */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <p style={{ fontWeight: 800, fontSize: "28px", color: "#1a1a2e", letterSpacing: "-0.5px", lineHeight: 1 }}>
          $8,945.<span style={{ fontSize: "20px", fontWeight: 600 }}>89</span>
        </p>
        <span style={{ background: "#e8f5ee", color: "#1f8a5b", fontSize: "11px", fontWeight: 600, padding: "4px 10px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "3px" }}>
          <TrendingUp size={11} strokeWidth={2.5} /> +2.8%
        </span>
      </div>
    </div>
  );
}
