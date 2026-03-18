"use client";
import {
  LayoutGrid, BarChart2, Wallet, CreditCard,
  ArrowLeftRight, Mail, Clock, Settings, LogOut,
} from "lucide-react";
import { useState } from "react";

const Btn = ({ icon: Icon, label, active, onClick }: {
  icon: React.ElementType; label: string; active?: boolean; onClick?: () => void;
}) => (
  <button title={label} onClick={onClick} style={{
    width: "44px", height: "44px",
    display: "flex", alignItems: "center", justifyContent: "center",
    borderRadius: "14px",
    background: active ? "#1f8a5b" : "transparent",
    color: active ? "#fff" : "#b0b8c1",
    border: "none", cursor: "pointer",
    transition: "all 0.18s",
    boxShadow: active ? "0 6px 18px rgba(31,138,91,0.35)" : "none",
  }}>
    <Icon size={20} />
  </button>
);

export default function Sidebar() {
  const [active, setActive] = useState(0);
  const set = (i: number) => () => setActive(i);

  return (
    <aside style={{
      width: "64px", background: "#fff", borderRadius: "20px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "space-between",
      padding: "16px 0", flexShrink: 0,
    }}>

      {/* ── GROUP 1: main navigation ── */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
        <Btn icon={LayoutGrid} label="Dashboard" active={active === 0} onClick={set(0)} />
        <Btn icon={BarChart2}  label="Reports"   active={active === 1} onClick={set(1)} />
        <Btn icon={Wallet}     label="Wallet"    active={active === 2} onClick={set(2)} />
        <Btn icon={CreditCard} label="Cards"     active={active === 3} onClick={set(3)} />

        {/* ── SPACE between group 1 and 2 ── */}
        <div style={{ height: "20px" }} />

        {/* ── GROUP 2: tools ── */}
        <Btn icon={ArrowLeftRight} label="Transfer" active={active === 4} onClick={set(4)} />
        <Btn icon={Mail}           label="Messages" active={active === 5} onClick={set(5)} />
        <Btn icon={Clock}          label="History"  active={active === 6} onClick={set(6)} />
      </div>

      {/* ── GROUP 3: bottom — settings + logout ── */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
        <Btn icon={Settings} label="Settings" active={active === 7} onClick={set(7)} />
        <Btn icon={LogOut}   label="Logout"   active={active === 8} onClick={set(8)} />
      </div>

    </aside>
  );
}
