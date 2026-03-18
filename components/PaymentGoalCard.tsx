"use client";
import { ArrowUpRight, Wifi } from "lucide-react";

export default function PaymentGoalCard() {
  return (
    <div style={{
      background: "#fff", borderRadius: "20px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
      padding: "16px",                          /* menos padding = menos alto */
      display: "flex", flexDirection: "column", gap: "12px",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: "14px", color: "#1a1a2e" }}>Payment Goal</p>
          <p style={{ fontSize: "11px", color: "#9ca3af", marginTop: "1px" }}>Total amount goal</p>
        </div>
        <button style={{
          width: "28px", height: "28px", borderRadius: "50%",
          background: "#f5f7f6", border: "none", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <ArrowUpRight size={13} color="#9ca3af" />
        </button>
      </div>

      {/* VISA Card — padding reducido */}
      <div style={{
        background: "linear-gradient(135deg, #1f8a5b 0%, #0f5c38 100%)",
        borderRadius: "16px",
        padding: "14px 16px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(15,92,56,0.38)",
      }}>
        <div style={{ position: "absolute", top: "-20px", right: "-20px", width: "90px", height: "90px", background: "rgba(255,255,255,0.07)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "-30px", left: "-12px", width: "100px", height: "100px", background: "rgba(255,255,255,0.05)", borderRadius: "50%" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
            <span style={{ color: "white", fontWeight: 800, fontSize: "18px", letterSpacing: "3px", fontStyle: "italic" }}>VISA</span>
            <Wifi size={16} color="rgba(255,255,255,0.7)" style={{ transform: "rotate(90deg)" }} />
          </div>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "10px", marginBottom: "3px" }}>Credit Card</p>
          <p style={{ color: "white", fontWeight: 700, fontSize: "18px", marginBottom: "10px" }}>$ 78,989.09</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "11px", letterSpacing: "2px" }}>•••• 909090</span>
            <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "10px" }}>EXP 09/26</span>
          </div>
        </div>
      </div>

      {/* Weekly Revenue */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontSize: "11px", color: "#9ca3af", marginBottom: "2px" }}>Weekly Revenue</p>
          <p style={{ fontWeight: 700, fontSize: "17px", color: "#1a1a2e" }}>+3,945 USD</p>
        </div>
        <span style={{
          background: "#e8f5ee", color: "#1f8a5b",
          fontSize: "11px", fontWeight: 600,
          padding: "3px 9px", borderRadius: "999px",
        }}>+12.8%</span>
      </div>
    </div>
  );
}
