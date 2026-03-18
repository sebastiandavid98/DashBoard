"use client";
import { ArrowUpRight, TrendingUp } from "lucide-react";

const DribbbleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" fill="#ea4c89"/>
    <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72M19.13 5.09c-3.72 4.35-8.94 5.66-16.88 5.85M21.63 12c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"
      stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
const GoogleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);
const AmazonIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24">
    <rect width="24" height="24" rx="5" fill="#FF9900"/>
    <text x="12" y="15.5" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1a1a2e" fontFamily="Georgia,serif">a</text>
    <path d="M6.5 18c2.8 1.6 6 2 9.5 1" stroke="#1a1a2e" strokeWidth="1.4" strokeLinecap="round"/>
    <path d="M15 18l1.8 1-.9 1.6" stroke="#1a1a2e" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* History clock icon */
const HistoryIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="#1f8a5b" strokeWidth="1.8"/>
    <path d="M12 7v5l3 3" stroke="#1f8a5b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* Credit card icon */
const CardIcon = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
    <rect x="2" y="5" width="20" height="14" rx="3" stroke="#1f8a5b" strokeWidth="1.8"/>
    <path d="M2 10h20" stroke="#1f8a5b" strokeWidth="1.8"/>
    <rect x="5" y="13" width="5" height="3" rx="1" fill="#1f8a5b" opacity="0.5"/>
    <circle cx="17" cy="14.5" r="2" fill="#1f8a5b" opacity="0.3"/>
    <circle cx="19.5" cy="14.5" r="2" fill="#1f8a5b" opacity="0.55"/>
  </svg>
);

const payments = [
  { name: "Dribbble Design", change: "+18.67%", date: "16 Jun 2025", time: "10:30 PM", status: "Successful", amount: "89,345.23 USD", icon: <DribbbleIcon /> },
  { name: "Google Pay",      change: "+9.34%",  date: "15 Jun 2025", time: "11:45 PM", status: "Successful", amount: "12,345.89 USD", icon: <GoogleIcon />   },
  { name: "Amazon Shopping", change: "+12.23%", date: "14 Jun 2025", time: "10:15 PM", status: "Successful", amount: "32,123.67 USD", icon: <AmazonIcon />   },
];

const iconBox = {
  width: "36px", height: "36px", borderRadius: "10px",
  background: "#e8f5ee",
  display: "flex", alignItems: "center", justifyContent: "center",
} as React.CSSProperties;

const expandBtn = {
  width: "28px", height: "28px", borderRadius: "50%",
  background: "#f5f7f6", border: "none", cursor: "pointer",
  display: "flex", alignItems: "center", justifyContent: "center",
  flexShrink: 0,
} as React.CSSProperties;

export default function PaymentPanel() {
  return (
    <div style={{ background: "#fff", borderRadius: "20px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", overflow: "hidden" }}>

      {/* ══ PAYMENT HISTORY ══ */}
      <div style={{ padding: "20px 20px 16px" }}>

        {/* Section header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={iconBox}><HistoryIcon /></div>
            <div>
              <p style={{ fontWeight: 700, fontSize: "14px", color: "#1a1a2e" }}>Payment History</p>
              <p style={{ fontSize: "11px", color: "#9ca3af", marginTop: "1px" }}>Recent payments history</p>
            </div>
          </div>
          <button style={expandBtn}><ArrowUpRight size={13} color="#9ca3af" /></button>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "460px" }}>
            <thead>
              <tr>
                {["Name", "Date", "Time", "Status", "Amount"].map((h) => (
                  <th key={h} style={{
                    textAlign: h === "Amount" ? "right" : "left",
                    paddingBottom: "10px", fontSize: "11px",
                    color: "#9ca3af", fontWeight: 500,
                    borderBottom: "1px solid #f0f2f1",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {payments.map((p, i) => (
                <tr key={i} style={{ borderBottom: i < payments.length - 1 ? "1px solid #f5f7f6" : "none" }}>
                  <td style={{ padding: "12px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
                        {p.icon}
                      </div>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: "13px", color: "#1a1a2e" }}>{p.name}</p>
                        <p style={{ fontSize: "11px", color: "#1f8a5b", marginTop: "1px" }}>{p.change}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: "12px", color: "#6b7280", padding: "12px 8px 12px 0", whiteSpace: "nowrap" }}>{p.date}</td>
                  <td style={{ fontSize: "12px", color: "#6b7280", padding: "12px 8px 12px 0", whiteSpace: "nowrap" }}>{p.time}</td>
                  <td style={{ padding: "12px 8px 12px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
                      <span style={{ fontSize: "12px", color: "#16a34a", fontWeight: 500 }}>{p.status}</span>
                    </div>
                  </td>
                  <td style={{ textAlign: "right", fontSize: "12px", fontWeight: 700, color: "#1a1a2e", padding: "12px 0", whiteSpace: "nowrap" }}>{p.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── full-width divider ── */}
      <div style={{ height: "1px", background: "#f0f2f1" }} />

      {/* ══ AMOUNT OF CREDIT ══ */}
      <div style={{ padding: "16px 20px 20px" }}>

        {/* Section header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={iconBox}><CardIcon /></div>
            <div>
              <p style={{ fontWeight: 700, fontSize: "13px", color: "#1a1a2e" }}>Amount of credit</p>
              <p style={{ fontSize: "11px", color: "#9ca3af", marginTop: "1px" }}>Total refund amount with fee</p>
            </div>
          </div>
          <button style={expandBtn}><ArrowUpRight size={13} color="#9ca3af" /></button>
        </div>

        {/* Big value + badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <p style={{ fontWeight: 800, fontSize: "28px", color: "#1a1a2e", letterSpacing: "-0.5px", lineHeight: 1 }}>
            $8,945.<span style={{ fontSize: "20px", fontWeight: 600 }}>89</span>
          </p>
          <span style={{
            background: "#e8f5ee", color: "#1f8a5b",
            fontSize: "11px", fontWeight: 600,
            padding: "4px 10px", borderRadius: "999px",
            display: "inline-flex", alignItems: "center", gap: "3px",
          }}>
            <TrendingUp size={11} strokeWidth={2.5} /> +2.8%
          </span>
        </div>
      </div>

    </div>
  );
}
