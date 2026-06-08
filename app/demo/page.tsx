"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import LinearProgress from "@mui/material/LinearProgress";
import IconButton from "@mui/material/IconButton";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import NotificationsRoundedIcon from "@mui/icons-material/NotificationsRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import DirectionsBusRoundedIcon from "@mui/icons-material/DirectionsBusRounded";
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";
import CrisisAlertRoundedIcon from "@mui/icons-material/CrisisAlertRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import StopRoundedIcon from "@mui/icons-material/StopRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import ChatBubbleRoundedIcon from "@mui/icons-material/ChatBubbleRounded";
import MapRoundedIcon from "@mui/icons-material/MapRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import SupportAgentRoundedIcon from "@mui/icons-material/SupportAgentRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import MedicalServicesRoundedIcon from "@mui/icons-material/MedicalServicesRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import SosRoundedIcon from "@mui/icons-material/SosRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import DispatchRoundedIcon from "@mui/icons-material/HeadsetMicRounded";

const LiveMap = dynamic(() => import("./components/LiveMap"), {
  ssr: false,
  loading: () => (
    <div style={{ height: 240, background: "#f0ede6", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ color: "#9e9a8e", fontSize: 13, fontWeight: 600 }}>Loading map…</span>
    </div>
  ),
});

type Screen =
  | "welcome"
  | "role-select"
  | "parent-home"
  | "parent-alerts"
  | "parent-profile"
  | "driver-home"
  | "driver-attendance"
  | "driver-sos";

// ── Brand colors ────────────────────────────────────────────────────
const C = {
  primary: "#705d00",
  primaryDim: "#ffd700",
  primaryLight: "#fff8d6",
  surface: "#f7f5f0",
  card: "#ffffff",
  text: "#1c1a15",
  textMuted: "#6b6452",
  green: "#1b6d24",
  greenBg: "#ecfaec",
  blue: "#4c56af",
  blueBg: "#eef0ff",
  red: "#ba1a1a",
  redBg: "#fff0f0",
  border: "rgba(112,93,0,0.12)",
};

const BusLogo = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <rect width="32" height="32" rx="8" fill="#F97316" />
    <rect x="4" y="8" width="24" height="13" rx="2.5" fill="white" />
    <rect x="6" y="10" width="5" height="4" rx="1" fill="#F97316" />
    <rect x="13.5" y="10" width="5" height="4" rx="1" fill="#F97316" />
    <rect x="21" y="10" width="5" height="4" rx="1" fill="#F97316" />
    <rect x="4" y="18" width="24" height="2" fill="white" opacity="0.35" />
    <circle cx="10" cy="24" r="3" fill="white" />
    <circle cx="22" cy="24" r="3" fill="white" />
    <circle cx="10" cy="24" r="1.2" fill="#F97316" />
    <circle cx="22" cy="24" r="1.2" fill="#F97316" />
  </svg>
);

const students = [
  { id: 1, name: "Arjun K.", stop: "Maple Avenue", boarded: true, initials: "AK", color: "#ffd700" },
  { id: 2, name: "Zara S.", stop: "Park Street", boarded: false, initials: "ZS", color: "#c8e6c9" },
  { id: 3, name: "Reyansh P.", stop: "Oak Ridge", boarded: true, initials: "RP", color: "#bbdefb" },
  { id: 4, name: "Diya M.", stop: "River Road", boarded: false, initials: "DM", color: "#f8bbd9" },
  { id: 5, name: "Aarav T.", stop: "Hilltop Cir", boarded: true, initials: "AT", color: "#d1c4e9" },
  { id: 6, name: "Meera L.", stop: "Elm Drive", boarded: false, initials: "ML", color: "#ffe0b2" },
  { id: 7, name: "Kabir N.", stop: "Jacaranda St", boarded: true, initials: "KN", color: "#b2dfdb" },
  { id: 8, name: "Sia R.", stop: "Bougainvillea Rd", boarded: false, initials: "SR", color: "#f0f4c3" },
];

const alerts = [
  { id: 1, icon: <DirectionsBusRoundedIcon />, title: "Bus has started", time: "7:42 AM", desc: "Morning Route #104 is now active", type: "info" },
  { id: 2, icon: <CheckCircleRoundedIcon />, title: "Arjun boarded the bus", time: "7:51 AM", desc: "Marked present by Meena Aunty at Maple Ave stop", type: "success" },
  { id: 3, icon: <LocationOnRoundedIcon />, title: "Bus is 3 stops away", time: "8:09 AM", desc: "Estimated arrival at your stop in ~6 min", type: "warn" },
  { id: 4, icon: <SchoolRoundedIcon />, title: "Arrived at school", time: "8:34 AM", desc: "Arjun has been safely dropped at DPS Indiranagar", type: "success" },
];

export default function DemoPage() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [tripActive, setTripActive] = useState(false);
  const [attendance, setAttendance] = useState<Record<number, boolean | null>>(
    Object.fromEntries(students.map((s) => [s.id, s.boarded ? true : null]))
  );
  const [sosActive, setSosActive] = useState(false);

  const go = (s: Screen) => setScreen(s);

  // ── WELCOME ────────────────────────────────────────────────────
  if (screen === "welcome") return (
    <PhoneFrame>
      <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", background: "linear-gradient(160deg, #1c1710 0%, #2d2510 50%, #1a1a2e 100%)", padding: "0 28px 48px" }}>
        {/* Status bar area */}
        <div style={{ height: 56 }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 0, paddingBottom: 32 }}>
          <div style={{ marginBottom: 28, position: "relative" }}>
            <div style={{ width: 90, height: 90, borderRadius: 22, background: "rgba(255,215,0,0.12)", display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid rgba(255,215,0,0.25)", backdropFilter: "blur(12px)" }}>
              <BusLogo size={52} />
            </div>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 800, color: "#fff", margin: 0, letterSpacing: "-0.5px" }}>Bus Buddy</h1>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", margin: "8px 0 0", fontWeight: 500, textAlign: "center" }}>School bus safety & tracking</p>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.30)", margin: "4px 0 0", textAlign: "center" }}>Give parents peace of mind every morning.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Button
            fullWidth
            onClick={() => go("role-select")}
            variant="contained"
            size="large"
            sx={{
              py: 1.8, borderRadius: "14px", fontSize: 15, fontWeight: 700,
              background: "linear-gradient(135deg, #ffd700 0%, #f5c200 100%)",
              color: "#705e00", boxShadow: "0 8px 24px rgba(255,215,0,0.35)",
              textTransform: "none",
              "&:hover": { background: "linear-gradient(135deg, #ffe44d 0%, #ffd700 100%)" },
            }}
          >
            Explore Demo
          </Button>
          <p style={{ textAlign: "center", fontSize: 11, color: "rgba(255,255,255,0.2)", margin: 0 }}>Interactive prototype · not a real app</p>
        </div>
      </div>
    </PhoneFrame>
  );

  // ── ROLE SELECT ────────────────────────────────────────────────
  if (screen === "role-select") return (
    <PhoneFrame>
      <div style={{ minHeight: "100dvh", background: C.surface, padding: "56px 20px 40px" }}>
        <button onClick={() => go("welcome")} style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 4, color: C.primary, fontWeight: 600, fontSize: 14, cursor: "pointer", padding: 0, marginBottom: 32 }}>
          <ArrowBackRoundedIcon sx={{ fontSize: 18 }} /> Back
        </button>
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 26, fontWeight: 800, color: C.text, margin: 0, letterSpacing: "-0.3px" }}>Choose your view</h2>
          <p style={{ fontSize: 14, color: C.textMuted, margin: "6px 0 0" }}>Experience the app from any role</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Parent card */}
          <button
            onClick={() => go("parent-home")}
            style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 20, padding: "22px 20px", textAlign: "left", cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", transition: "transform .15s,box-shadow .15s" }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: C.primaryLight, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 26 }}>👨‍👩‍👦</span>
              </div>
              <Chip label="Parent" size="small" sx={{ background: C.primaryLight, color: C.primary, fontWeight: 700, fontSize: 11 }} />
            </div>
            <p style={{ fontSize: 17, fontWeight: 700, color: C.text, margin: "0 0 6px" }}>Parent App</p>
            <p style={{ fontSize: 13, color: C.textMuted, margin: 0, lineHeight: 1.5 }}>Live bus tracking, arrival alerts, child safety profile & boarding notifications.</p>
            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 4, color: C.primary, fontWeight: 700, fontSize: 13 }}>
              Open Parent App <ChevronRightRoundedIcon sx={{ fontSize: 18 }} />
            </div>
          </button>
          {/* Driver card */}
          <button
            onClick={() => go("driver-home")}
            style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 20, padding: "22px 20px", textAlign: "left", cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", transition: "transform .15s" }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: C.blueBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <DirectionsBusRoundedIcon sx={{ fontSize: 26, color: C.blue }} />
              </div>
              <Chip label="Driver / Attendant" size="small" sx={{ background: C.blueBg, color: C.blue, fontWeight: 700, fontSize: 11 }} />
            </div>
            <p style={{ fontSize: 17, fontWeight: 700, color: C.text, margin: "0 0 6px" }}>Driver & Attendant App</p>
            <p style={{ fontSize: 13, color: C.textMuted, margin: 0, lineHeight: 1.5 }}>Start & end trips, mark student attendance, view route and trigger emergency alerts.</p>
            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 4, color: C.blue, fontWeight: 700, fontSize: 13 }}>
              Open Driver App <ChevronRightRoundedIcon sx={{ fontSize: 18 }} />
            </div>
          </button>
        </div>
      </div>
    </PhoneFrame>
  );

  // ── PARENT HOME ─────────────────────────────────────────────────
  if (screen === "parent-home") return (
    <PhoneFrame>
      <div style={{ minHeight: "100dvh", background: C.surface }}>
        {/* Top bar */}
        <div style={{ background: C.card, padding: "52px 20px 16px", boxShadow: "0 1px 0 rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Avatar sx={{ width: 40, height: 40, bgcolor: "#ffd700", color: C.primary, fontWeight: 700, fontSize: 16 }}>P</Avatar>
              <div>
                <p style={{ fontSize: 11, color: C.textMuted, margin: 0, fontWeight: 500 }}>Good morning,</p>
                <p style={{ fontSize: 15, fontWeight: 700, color: C.text, margin: 0 }}>Priya</p>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Chip
                size="small"
                icon={<span style={{ width: 6, height: 6, borderRadius: "50%", background: C.green, marginLeft: 8 }} />}
                label="Live"
                sx={{ background: C.greenBg, color: C.green, fontWeight: 700, fontSize: 11 }}
              />
              <IconButton size="small" sx={{ color: C.textMuted }}>
                <SettingsRoundedIcon sx={{ fontSize: 20 }} />
              </IconButton>
            </div>
          </div>
        </div>
        {/* Content */}
        <div style={{ padding: "16px 16px 96px" }}>
          {/* ETA hero card */}
          <div style={{ background: "linear-gradient(135deg, #705d00 0%, #9a8200 100%)", borderRadius: 20, padding: "18px 20px", marginBottom: 14, boxShadow: "0 8px 28px rgba(112,93,0,0.28)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -20, top: -20, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
            <div style={{ position: "absolute", right: 20, bottom: -30, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative" }}>
              <div>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", margin: "0 0 2px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Arjun's bus · Route #104</p>
                <p style={{ fontSize: 38, fontWeight: 800, color: "#fff", margin: 0, lineHeight: 1.1 }}>7 min</p>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", margin: "4px 0 0" }}>Arriving at your stop</p>
              </div>
              <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 14, padding: "10px 14px", textAlign: "center" }}>
                <ScheduleRoundedIcon sx={{ fontSize: 28, color: "#ffd700" }} />
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", margin: "4px 0 0", fontWeight: 600 }}>ETA 8:22</p>
              </div>
            </div>
          </div>
          {/* Map */}
          <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: 14, boxShadow: "0 2px 16px rgba(0,0,0,0.10)", border: `1px solid ${C.border}`, position: "relative" }}>
            <LiveMap height={240} isDriver={false} zoom={14} />
            {/* Live badge */}
            <div style={{ position: "absolute", top: 12, left: 12, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(10px)", borderRadius: 20, padding: "5px 12px", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 2px 8px rgba(0,0,0,0.12)", border: "1px solid rgba(255,255,255,0.6)", zIndex: 1000 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: C.green, display: "block", animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: C.text }}>LIVE TRACKING</span>
              <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
            </div>
          </div>
          {/* Driver + Attendant */}
          <div style={{ background: C.card, borderRadius: 20, padding: "16px", marginBottom: 14, border: `1px solid ${C.border}`, boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.6px", margin: "0 0 12px" }}>Your Bus Crew</p>
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { role: "Driver", name: "Ramesh Kumar", bg: "#e3f2fd", icon: "🧑‍✈️" },
                { role: "Attendant", name: "Meena Aunty", bg: "#fff8e1", icon: "👩" },
              ].map((p) => (
                <div key={p.role} style={{ flex: 1, background: p.bg, borderRadius: 14, padding: "12px", display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontSize: 24 }}>{p.icon}</span>
                  <div>
                    <p style={{ fontSize: 10, color: C.textMuted, margin: 0, fontWeight: 600 }}>{p.role}</p>
                    <p style={{ fontSize: 13, fontWeight: 700, color: C.text, margin: "2px 0 0" }}>{p.name}</p>
                  </div>
                  <Button size="small" variant="outlined" startIcon={<PhoneRoundedIcon />} sx={{ borderRadius: "8px", textTransform: "none", fontSize: 11, fontWeight: 600, color: C.blue, borderColor: `${C.blue}40`, py: 0.5, mt: "auto" }}>
                    Call
                  </Button>
                </div>
              ))}
            </div>
          </div>
          {/* Quick actions */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
            {[
              { icon: <PhoneRoundedIcon sx={{ fontSize: 22, color: C.blue }} />, label: "Call", bg: C.blueBg },
              { icon: <ChatBubbleRoundedIcon sx={{ fontSize: 22, color: C.green }} />, label: "Message", bg: C.greenBg },
              { icon: <MapRoundedIcon sx={{ fontSize: 22, color: C.primary }} />, label: "Route", bg: C.primaryLight },
              { icon: <SosRoundedIcon sx={{ fontSize: 22, color: C.red }} />, label: "SOS", bg: C.redBg },
            ].map((a) => (
              <button key={a.label} style={{ background: a.bg, border: "none", borderRadius: 16, padding: "14px 6px 10px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}>
                {a.icon}
                <span style={{ fontSize: 11, fontWeight: 600, color: C.text }}>{a.label}</span>
              </button>
            ))}
          </div>
          {/* Journey timeline */}
          <div style={{ background: C.card, borderRadius: 20, padding: "16px", border: `1px solid ${C.border}`, boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.6px", margin: "0 0 14px" }}>Today's Journey</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                { done: true, time: "7:42 AM", label: "Bus started at depot" },
                { done: true, time: "7:51 AM", label: "Arjun boarded ✓" },
                { done: false, time: "~8:22 AM", label: "Arrives at your stop" },
                { done: false, time: "~8:35 AM", label: "Drops at school" },
              ].map((item, i, arr) => (
                <div key={i} style={{ display: "flex", gap: 14, paddingBottom: i < arr.length - 1 ? 14 : 0 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: item.done ? C.green : "#e0e0e0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {item.done && <CheckCircleRoundedIcon sx={{ fontSize: 14, color: "white" }} />}
                    </div>
                    {i < arr.length - 1 && <div style={{ width: 2, flex: 1, background: item.done ? `${C.green}40` : "#e0e0e040", marginTop: 4, minHeight: 16 }} />}
                  </div>
                  <div style={{ paddingBottom: 2 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: item.done ? C.text : "#bbb", margin: "0 0 2px" }}>{item.label}</p>
                    <p style={{ fontSize: 11, color: item.done ? C.green : "#ccc", margin: 0 }}>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Bottom nav */}
        <ParentNav value="home" go={go} />
      </div>
    </PhoneFrame>
  );

  // ── PARENT ALERTS ───────────────────────────────────────────────
  if (screen === "parent-alerts") return (
    <PhoneFrame>
      <div style={{ minHeight: "100dvh", background: C.surface }}>
        <div style={{ background: C.card, padding: "52px 20px 16px", boxShadow: "0 1px 0 rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0 }}>Alerts</h1>
              <p style={{ fontSize: 12, color: C.textMuted, margin: "3px 0 0" }}>Monday, 9 June · 4 updates today</p>
            </div>
            <BusLogo size={30} />
          </div>
        </div>
        <div style={{ padding: "16px 16px 96px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {alerts.map((a) => {
              const colors = {
                success: { bg: C.greenBg, border: `${C.green}30`, icon: C.green },
                warn: { bg: "#fffbec", border: "#f5c20030", icon: "#b08000" },
                info: { bg: C.blueBg, border: `${C.blue}30`, icon: C.blue },
              }[a.type] ?? { bg: C.card, border: C.border, icon: C.textMuted };
              return (
                <div key={a.id} style={{ background: colors.bg, border: `1.5px solid ${colors.border}`, borderRadius: 18, padding: "14px 16px" }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: colors.icon + "18", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: colors.icon }}>
                      {a.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 3 }}>
                        <p style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: 0 }}>{a.title}</p>
                        <span style={{ fontSize: 11, color: C.textMuted, whiteSpace: "nowrap", marginLeft: 8 }}>{a.time}</span>
                      </div>
                      <p style={{ fontSize: 12, color: C.textMuted, margin: 0, lineHeight: 1.5 }}>{a.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{ background: "#f5f5f5", border: `1px dashed ${C.border}`, borderRadius: 14, padding: "14px 16px", textAlign: "center" }}>
              <p style={{ fontSize: 12, color: C.textMuted, margin: 0, fontWeight: 600 }}>SMS alerts also enabled</p>
              <p style={{ fontSize: 11, color: "#999", margin: "3px 0 0" }}>Texts sent when app notification is missed</p>
            </div>
          </div>
        </div>
        <ParentNav value="alerts" go={go} />
      </div>
    </PhoneFrame>
  );

  // ── PARENT PROFILE ──────────────────────────────────────────────
  if (screen === "parent-profile") return (
    <PhoneFrame>
      <div style={{ minHeight: "100dvh", background: C.surface }}>
        <div style={{ background: C.card, padding: "52px 20px 16px", boxShadow: "0 1px 0 rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0 }}>Safety Profile</h1>
            <BusLogo size={30} />
          </div>
        </div>
        <div style={{ padding: "20px 16px 96px" }}>
          {/* Child hero */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
            <div style={{ position: "relative", marginBottom: 12 }}>
              <Avatar sx={{ width: 88, height: 88, bgcolor: C.primaryDim, color: C.primary, fontSize: 40, border: `4px solid ${C.primaryDim}`, boxShadow: `0 4px 20px ${C.primaryDim}60` }}>👦</Avatar>
              <div style={{ position: "absolute", bottom: 0, right: 0, background: C.green, borderRadius: 20, padding: "3px 8px", display: "flex", alignItems: "center", gap: 3, border: "2px solid white" }}>
                <VerifiedRoundedIcon sx={{ fontSize: 11, color: "white" }} />
                <span style={{ fontSize: 9, color: "white", fontWeight: 700 }}>VERIFIED</span>
              </div>
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0 }}>Arjun Kumar</h2>
            <p style={{ fontSize: 13, color: C.textMuted, margin: "4px 0 0" }}>Grade 4-B · Roll #24</p>
          </div>
          {/* Safety ID */}
          <div style={{ background: "linear-gradient(135deg, #1c1710 0%, #2d2510 100%)", borderRadius: 20, padding: "20px", marginBottom: 14, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -20, top: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,215,0,0.07)" }} />
            <p style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,215,0,0.7)", margin: "0 0 14px", textTransform: "uppercase", letterSpacing: "1px" }}>Safety ID Card</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: 28, fontWeight: 900, color: "#fff", margin: 0, letterSpacing: "3px" }}>BB-9821</p>
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", margin: "6px 0 0" }}>Scan to verify boarding</p>
              </div>
              <div style={{ background: "white", borderRadius: 12, padding: 10 }}>
                <QRGrid />
              </div>
            </div>
          </div>
          {/* Info grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
            <div style={{ gridColumn: "1/-1", background: C.card, borderRadius: 16, padding: "14px 16px", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: C.redBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <LocationOnRoundedIcon sx={{ fontSize: 20, color: C.red }} />
              </div>
              <div>
                <p style={{ fontSize: 10, color: C.textMuted, margin: 0, fontWeight: 600 }}>Pickup / Drop-off</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: C.text, margin: "3px 0 0" }}>Oakwood Gardens, Stop 3</p>
              </div>
            </div>
            <div style={{ background: C.card, borderRadius: 16, padding: "14px", border: `1px solid ${C.border}` }}>
              <MedicalServicesRoundedIcon sx={{ fontSize: 20, color: C.green, mb: 0.5 }} />
              <p style={{ fontSize: 10, color: C.textMuted, margin: "4px 0 6px", fontWeight: 600 }}>Medical</p>
              <Chip label="No allergies" size="small" sx={{ background: C.greenBg, color: C.green, fontWeight: 600, fontSize: 10 }} />
            </div>
            <div style={{ background: C.card, borderRadius: 16, padding: "14px", border: `1px solid ${C.border}` }}>
              <RouteRoundedIcon sx={{ fontSize: 20, color: C.blue, mb: 0.5 }} />
              <p style={{ fontSize: 10, color: C.textMuted, margin: "4px 0 6px", fontWeight: 600 }}>Bus Route</p>
              <p style={{ fontSize: 14, fontWeight: 800, color: C.blue, margin: 0 }}>Yellow 4B</p>
            </div>
          </div>
          {/* Emergency contacts */}
          <div style={{ background: C.card, borderRadius: 20, padding: "16px", border: `1px solid ${C.border}` }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.6px", margin: "0 0 12px" }}>Emergency Contacts</p>
            {[
              { name: "Priya (Mother)", phone: "+91 98765-43210", avatar: "P", color: "#fce4ec" },
              { name: "Rahul (Father)", phone: "+91 98765-43211", avatar: "R", color: "#e3f2fd" },
            ].map((c) => (
              <div key={c.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 12, borderBottom: `1px solid ${C.border}`, marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Avatar sx={{ width: 40, height: 40, bgcolor: c.color, color: C.text, fontWeight: 700 }}>{c.avatar}</Avatar>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: C.text, margin: 0 }}>{c.name}</p>
                    <p style={{ fontSize: 11, color: C.textMuted, margin: "2px 0 0" }}>{c.phone}</p>
                  </div>
                </div>
                <IconButton size="small" sx={{ background: C.green, color: "white", "&:hover": { background: "#145c1c" }, width: 36, height: 36 }}>
                  <PhoneRoundedIcon sx={{ fontSize: 17 }} />
                </IconButton>
              </div>
            ))}
          </div>
          <Button fullWidth variant="outlined" onClick={() => go("role-select")} sx={{ mt: 2, borderRadius: "12px", textTransform: "none", fontWeight: 600, color: C.textMuted, borderColor: C.border }}>
            ← Demo menu
          </Button>
        </div>
        <ParentNav value="profile" go={go} />
      </div>
    </PhoneFrame>
  );

  // ── DRIVER HOME ─────────────────────────────────────────────────
  if (screen === "driver-home") return (
    <PhoneFrame>
      <div style={{ minHeight: "100dvh", background: C.surface }}>
        <div style={{ background: C.card, padding: "52px 20px 16px", boxShadow: "0 1px 0 rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Avatar sx={{ width: 40, height: 40, bgcolor: C.blueBg, color: C.blue, fontSize: 20 }}>🧑‍✈️</Avatar>
              <div>
                <p style={{ fontSize: 11, color: C.textMuted, margin: 0, fontWeight: 500 }}>Driver</p>
                <p style={{ fontSize: 15, fontWeight: 700, color: C.text, margin: 0 }}>Ramesh Kumar</p>
              </div>
            </div>
            <Chip
              size="small"
              icon={<span style={{ width: 6, height: 6, borderRadius: "50%", background: tripActive ? C.green : "#aaa", marginLeft: 8 }} />}
              label={tripActive ? "Trip Active" : "Ready"}
              sx={{ background: tripActive ? C.greenBg : "#f5f5f5", color: tripActive ? C.green : C.textMuted, fontWeight: 700, fontSize: 11 }}
            />
          </div>
        </div>
        <div style={{ padding: "16px 16px 96px" }}>
          {/* Route card */}
          <div style={{ background: C.card, borderRadius: 20, padding: "18px", marginBottom: 14, border: `1px solid ${C.border}`, boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div>
                <p style={{ fontSize: 11, color: C.textMuted, margin: 0, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>Morning Route</p>
                <p style={{ fontSize: 28, fontWeight: 900, color: C.text, margin: "2px 0 0", lineHeight: 1 }}>#104</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: 11, color: C.textMuted, margin: 0, fontWeight: 500 }}>School ETA</p>
                <p style={{ fontSize: 22, fontWeight: 800, color: C.primary, margin: 0 }}>8:35</p>
              </div>
            </div>
            {tripActive && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: C.textMuted, marginBottom: 6, fontWeight: 600 }}>
                  <span>3 of 12 stops completed</span>
                  <span style={{ color: C.primary, fontWeight: 700 }}>25%</span>
                </div>
                <LinearProgress variant="determinate" value={25} sx={{ height: 8, borderRadius: 4, bgcolor: "#f0ece4", "& .MuiLinearProgress-bar": { bgcolor: C.primaryDim, borderRadius: 4 } }} />
              </div>
            )}
            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={tripActive ? <StopRoundedIcon /> : <PlayArrowRoundedIcon />}
              onClick={() => setTripActive(!tripActive)}
              sx={{
                py: 1.8, borderRadius: "14px", fontSize: 15, fontWeight: 700, textTransform: "none",
                background: tripActive ? "#1c1c1c" : `linear-gradient(135deg, ${C.primaryDim} 0%, #f5c200 100%)`,
                color: tripActive ? "white" : C.primary,
                boxShadow: tripActive ? "0 4px 16px rgba(0,0,0,0.2)" : `0 6px 20px ${C.primaryDim}60`,
                "&:hover": { background: tripActive ? "#2e2e2e" : `linear-gradient(135deg, #ffe44d, ${C.primaryDim})` },
              }}
            >
              {tripActive ? "End Trip" : "Start Trip"}
            </Button>
          </div>
          {/* Map */}
          <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: `1px solid ${C.border}` }}>
            <LiveMap height={200} isDriver={true} zoom={14} />
          </div>
          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
            {[
              { val: tripActive ? "14" : "—", label: "Onboard", color: C.green, bg: C.greenBg },
              { val: "28", label: "Total", color: C.text, bg: C.card },
              { val: tripActive ? "8:35" : "—", label: "School ETA", color: C.primary, bg: C.primaryLight },
            ].map((s) => (
              <div key={s.label} style={{ background: s.bg, borderRadius: 16, padding: "14px 10px", textAlign: "center", border: `1px solid ${C.border}` }}>
                <p style={{ fontSize: 22, fontWeight: 900, color: s.color, margin: 0 }}>{s.val}</p>
                <p style={{ fontSize: 10, color: C.textMuted, margin: "3px 0 0", fontWeight: 600 }}>{s.label}</p>
              </div>
            ))}
          </div>
          {/* Secondary actions */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <button style={{ background: C.blueBg, border: "none", borderRadius: 16, padding: "16px 14px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <DispatchRoundedIcon sx={{ fontSize: 22, color: C.blue }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: C.blue }}>Contact Dispatch</span>
            </button>
            <button onClick={() => go("driver-sos")} style={{ background: C.redBg, border: "none", borderRadius: 16, padding: "16px 14px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <WarningAmberRoundedIcon sx={{ fontSize: 22, color: C.red }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: C.red }}>Emergency SOS</span>
            </button>
          </div>
        </div>
        <DriverNav value="home" go={go} />
      </div>
    </PhoneFrame>
  );

  // ── DRIVER ATTENDANCE ───────────────────────────────────────────
  if (screen === "driver-attendance") {
    const boardedCount = Object.values(attendance).filter(Boolean).length;
    return (
      <PhoneFrame>
        <div style={{ minHeight: "100dvh", background: C.surface }}>
          <div style={{ background: C.card, padding: "52px 20px 16px", boxShadow: "0 1px 0 rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 10 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div>
                <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0 }}>Attendance</h1>
                <p style={{ fontSize: 12, color: C.textMuted, margin: "3px 0 0" }}>Morning Route #104</p>
              </div>
              <Chip label={`${boardedCount}/${students.length} boarded`} size="small" sx={{ background: C.primaryLight, color: C.primary, fontWeight: 700 }} />
            </div>
            <LinearProgress variant="determinate" value={(boardedCount / students.length) * 100} sx={{ height: 6, borderRadius: 3, bgcolor: "#f0ece4", "& .MuiLinearProgress-bar": { bgcolor: C.green, borderRadius: 3 } }} />
          </div>
          <div style={{ padding: "14px 16px 96px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {students.map((s) => {
                const state = attendance[s.id];
                return (
                  <div key={s.id} style={{ background: state === true ? C.greenBg : state === false ? C.redBg : C.card, borderRadius: 18, padding: "12px 14px", border: `1.5px solid ${state === true ? C.green + "30" : state === false ? C.red + "25" : C.border}`, display: "flex", alignItems: "center", gap: 12, transition: "all .2s" }}>
                    <Avatar sx={{ width: 44, height: 44, bgcolor: s.color, color: C.text, fontWeight: 800, fontSize: 13, border: `2px solid ${state === true ? C.green : state === false ? C.red : "transparent"}` }}>
                      {s.initials}
                    </Avatar>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 700, color: C.text, margin: 0 }}>{s.name}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                        <LocationOnRoundedIcon sx={{ fontSize: 11, color: C.textMuted }} />
                        <p style={{ fontSize: 11, color: C.textMuted, margin: 0 }}>{s.stop}</p>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <IconButton
                        size="small"
                        onClick={() => setAttendance((a) => ({ ...a, [s.id]: true }))}
                        sx={{ width: 36, height: 36, background: state === true ? C.green : C.greenBg, color: state === true ? "white" : C.green, borderRadius: "10px", "&:hover": { background: C.green, color: "white" } }}
                      >
                        <CheckCircleRoundedIcon sx={{ fontSize: 20 }} />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => setAttendance((a) => ({ ...a, [s.id]: false }))}
                        sx={{ width: 36, height: 36, background: state === false ? C.red : C.redBg, color: state === false ? "white" : C.red, borderRadius: "10px", "&:hover": { background: C.red, color: "white" } }}
                      >
                        <CancelRoundedIcon sx={{ fontSize: 20 }} />
                      </IconButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <DriverNav value="attendance" go={go} />
        </div>
      </PhoneFrame>
    );
  }

  // ── DRIVER SOS ──────────────────────────────────────────────────
  if (screen === "driver-sos") return (
    <PhoneFrame>
      <div style={{ minHeight: "100dvh", background: sosActive ? "#1a0505" : C.surface, transition: "background .4s" }}>
        <div style={{ background: sosActive ? "#280808" : C.card, padding: "52px 20px 16px", boxShadow: "0 1px 0 rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 10, transition: "background .4s" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: sosActive ? "#fff" : C.text, margin: 0, transition: "color .4s" }}>Emergency</h1>
            <BusLogo size={30} />
          </div>
        </div>
        <div style={{ padding: "24px 20px 96px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* SOS button */}
          <div style={{ position: "relative", marginBottom: 28 }}>
            {sosActive && (
              <>
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 200, height: 200, borderRadius: "50%", background: `${C.red}15`, animation: "sosRing1 1.5s ease-out infinite" }} />
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 165, height: 165, borderRadius: "50%", background: `${C.red}20`, animation: "sosRing2 1.5s ease-out .3s infinite" }} />
              </>
            )}
            <style>{`@keyframes sosRing1{0%{transform:translate(-50%,-50%) scale(0.8);opacity:0.8}100%{transform:translate(-50%,-50%) scale(1.4);opacity:0}} @keyframes sosRing2{0%{transform:translate(-50%,-50%) scale(0.8);opacity:0.8}100%{transform:translate(-50%,-50%) scale(1.3);opacity:0}}`}</style>
            <button
              onClick={() => setSosActive(!sosActive)}
              style={{ position: "relative", width: 148, height: 148, borderRadius: "50%", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, background: sosActive ? `radial-gradient(circle, ${C.red}, #8b0000)` : `radial-gradient(circle, #ffdad6, #ffb4ab)`, boxShadow: sosActive ? `0 0 50px ${C.red}80, 0 8px 32px ${C.red}60` : `0 4px 24px ${C.red}30`, transition: "all .3s" }}
            >
              <SosRoundedIcon sx={{ fontSize: 48, color: sosActive ? "white" : C.red }} />
              <span style={{ fontSize: 12, fontWeight: 800, color: sosActive ? "rgba(255,255,255,0.9)" : C.red, letterSpacing: "1px" }}>{sosActive ? "ALERTING…" : "HOLD TO ACTIVATE"}</span>
            </button>
          </div>
          {sosActive && (
            <div style={{ background: C.red, borderRadius: 18, padding: "16px 20px", marginBottom: 20, width: "100%", textAlign: "center", boxShadow: `0 8px 28px ${C.red}50` }}>
              <p style={{ fontSize: 16, fontWeight: 800, color: "white", margin: 0 }}>🚨 Emergency Alert Sent</p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", margin: "6px 0 0" }}>School admin notified · GPS shared · Help en route</p>
            </div>
          )}
          {/* Emergency contacts */}
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: sosActive ? "rgba(255,255,255,0.4)" : C.textMuted, textTransform: "uppercase", letterSpacing: "0.6px", margin: "0 0 4px" }}>Emergency Contacts</p>
            {[
              { name: "School Admin", sub: "DPS Indiranagar", icon: <SchoolRoundedIcon />, color: C.blue, bg: C.blueBg },
              { name: "Emergency Services", sub: "Dial 112", icon: <WarningAmberRoundedIcon />, color: C.red, bg: C.redBg },
              { name: "Dispatch Center", sub: "1800-BUS-BUDDY", icon: <SupportAgentRoundedIcon />, color: C.green, bg: C.greenBg },
            ].map((c) => (
              <div key={c.name} style={{ background: sosActive ? "rgba(255,255,255,0.06)" : c.bg, borderRadius: 16, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", border: `1px solid ${c.color}20` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: c.color + "20", display: "flex", alignItems: "center", justifyContent: "center", color: c.color }}>
                    {c.icon}
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: sosActive ? "rgba(255,255,255,0.85)" : C.text, margin: 0 }}>{c.name}</p>
                    <p style={{ fontSize: 11, color: sosActive ? "rgba(255,255,255,0.4)" : C.textMuted, margin: "2px 0 0" }}>{c.sub}</p>
                  </div>
                </div>
                <IconButton size="small" sx={{ background: c.color, color: "white", "&:hover": { opacity: 0.9 }, width: 38, height: 38, borderRadius: "11px" }}>
                  <PhoneRoundedIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </div>
            ))}
          </div>
          <Button fullWidth variant="outlined" onClick={() => go("role-select")} sx={{ mt: 3, borderRadius: "12px", textTransform: "none", fontWeight: 600, color: sosActive ? "rgba(255,255,255,0.4)" : C.textMuted, borderColor: sosActive ? "rgba(255,255,255,0.1)" : C.border }}>
            ← Demo menu
          </Button>
        </div>
        <DriverNav value="sos" go={go} />
      </div>
    </PhoneFrame>
  );

  return null;
}

// ── Shared nav components — Android Material 3 style ────────────

type NavItem = {
  label: string;
  value: Screen;
  icon: React.ReactNode;
  activeIcon?: React.ReactNode;
  activeColor?: string;
  activeBg?: string;
};

function M3Nav({ items, value, go }: { items: NavItem[]; value: string; go: (s: Screen) => void }) {
  return (
    <div style={{
      position: "sticky", bottom: 0,
      background: "white", zIndex: 100,
      borderTop: "1px solid rgba(0,0,0,0.07)",
      display: "flex", alignItems: "stretch",
      paddingBottom: "env(safe-area-inset-bottom, 4px)",
    }}>
      {items.map((item) => {
        const active = value === item.value;
        const color = item.activeColor ?? "#705d00";
        const pillBg = item.activeBg ?? "rgba(112,93,0,0.10)";
        return (
          <button
            key={item.value}
            onClick={() => go(item.value)}
            style={{
              flex: 1, border: "none", background: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center",
              padding: "10px 4px 12px", gap: 4,
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {/* Pill indicator */}
            <div style={{
              width: 64, height: 32, borderRadius: 16,
              background: active ? pillBg : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.2s",
              color: active ? color : "#9e9a8e",
            }}>
              {active && item.activeIcon ? item.activeIcon : item.icon}
            </div>
            {/* Label */}
            <span style={{
              fontSize: 11, fontWeight: active ? 700 : 500,
              color: active ? color : "#9e9a8e",
              transition: "color 0.2s, font-weight 0.2s",
              letterSpacing: "0.2px",
              lineHeight: 1,
            }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ParentNav({ value, go }: { value: string; go: (s: Screen) => void }) {
  const items: NavItem[] = [
    {
      label: "Home", value: "parent-home",
      icon: <HomeRoundedIcon sx={{ fontSize: 24 }} />,
      activeIcon: <HomeRoundedIcon sx={{ fontSize: 24, fontVariationSettings: "'FILL' 1" }} />,
    },
    {
      label: "Alerts", value: "parent-alerts",
      icon: <NotificationsRoundedIcon sx={{ fontSize: 24 }} />,
      activeIcon: <NotificationsRoundedIcon sx={{ fontSize: 24 }} />,
    },
    {
      label: "Profile", value: "parent-profile",
      icon: <PersonRoundedIcon sx={{ fontSize: 24 }} />,
      activeIcon: <PersonRoundedIcon sx={{ fontSize: 24 }} />,
    },
  ];
  return <M3Nav items={items} value={value} go={go} />;
}

function DriverNav({ value, go }: { value: string; go: (s: Screen) => void }) {
  const items: NavItem[] = [
    {
      label: "Trip", value: "driver-home",
      icon: <DirectionsBusRoundedIcon sx={{ fontSize: 24 }} />,
      activeIcon: <DirectionsBusRoundedIcon sx={{ fontSize: 24 }} />,
    },
    {
      label: "Attendance", value: "driver-attendance",
      icon: <ChecklistRoundedIcon sx={{ fontSize: 24 }} />,
      activeIcon: <ChecklistRoundedIcon sx={{ fontSize: 24 }} />,
    },
    {
      label: "Emergency", value: "driver-sos",
      icon: <CrisisAlertRoundedIcon sx={{ fontSize: 24 }} />,
      activeIcon: <CrisisAlertRoundedIcon sx={{ fontSize: 24 }} />,
      activeColor: "#ba1a1a",
      activeBg: "rgba(186,26,26,0.10)",
    },
  ];
  return <M3Nav items={items} value={value} go={go} />;
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    // Outer shell — dark bg on desktop, transparent on mobile
    <div className="min-h-screen bg-[#111118] md:flex md:flex-col md:items-center md:justify-start md:py-6">
      {/* Desktop label */}
      <div className="hidden md:flex items-center gap-2 mb-3" style={{ color: "rgba(255,255,255,0.2)", fontSize: 12, fontWeight: 500 }}>
        <BusLogo size={16} />
        Bus Buddy · Interactive Demo
      </div>

      {/* Phone frame wrapper */}
      <div
        className="w-full bg-white md:max-w-[390px] md:rounded-[44px] md:overflow-hidden md:shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        style={{ position: "relative" }}
      >
        {/* Mock status bar — desktop only */}
        <div className="hidden md:flex items-center justify-between px-6 py-2" style={{ background: "white", fontSize: 12, fontWeight: 700, color: "#1c1a15" }}>
          <span>9:41</span>
          <div className="flex items-center gap-1.5" style={{ fontSize: 13 }}>
            <span>▲▲▲</span>
            <span>WiFi</span>
            <span>🔋</span>
          </div>
        </div>

        {/* Scroll container — 844px on desktop (iPhone-like), full height on mobile */}
        <div className="md:h-[844px] md:overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}

function QRGrid() {
  const pattern = [
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [1,0,1,1,1,0,1,0,1,1,0,1,0,0,1,0,1],
    [0,1,0,1,0,1,0,1,0,1,1,0,1,1,0,1,0],
    [1,0,1,0,1,0,1,0,1,0,1,1,0,1,1,0,1],
    [0,0,0,0,0,0,0,0,1,0,0,1,1,0,1,1,0],
    [1,1,1,1,1,1,1,0,0,1,1,0,1,0,0,1,1],
    [1,0,0,0,0,0,1,0,1,1,0,1,0,1,0,1,0],
    [1,0,1,1,1,0,1,0,0,0,1,0,1,0,1,0,1],
    [1,0,0,0,0,0,1,0,1,1,0,1,1,0,0,1,1],
    [1,1,1,1,1,1,1,0,0,0,1,1,0,1,0,1,0],
  ];
  const size = 4;
  return (
    <svg width={17 * size} height={17 * size} viewBox={`0 0 ${17 * size} ${17 * size}`}>
      {pattern.map((row, r) =>
        row.map((cell, c) =>
          cell ? <rect key={`${r}-${c}`} x={c * size} y={r * size} width={size - 0.5} height={size - 0.5} fill="#1c1a15" rx="0.5" /> : null
        )
      )}
    </svg>
  );
}
