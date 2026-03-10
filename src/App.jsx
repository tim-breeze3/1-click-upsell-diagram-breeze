import { useState } from "react";

const nodes = [
  { id: "checkout", label: "Checkout Complete", sublabel: "Order confirmed & payment processed", icon: "✓", color: "#10b981", x: 50, y: 6 },
  { id: "upsell", label: "Upsell Page Shown", sublabel: "Special one-time offer displayed", icon: "⚡", color: "#f59e0b", x: 50, y: 20 },
  { id: "decision", label: "Accept Offer?", sublabel: "Customer decides", icon: "?", color: "#6366f1", x: 50, y: 36, isDiamond: true },
  { id: "accept", label: "1-Click Accept", sublabel: "No re-entry of payment info", icon: "👍", color: "#10b981", x: 22, y: 54 },
  { id: "decline", label: "Decline Offer", sublabel: "Customer skips", icon: "✕", color: "#ef4444", x: 78, y: 54 },
  { id: "downsell", label: "Downsell?", sublabel: "Lighter alternative offered", icon: "↓", color: "#8b5cf6", x: 78, y: 70, isDiamond: true },
  { id: "charge", label: "Charge Applied", sublabel: "Item added to existing order", icon: "$", color: "#10b981", x: 22, y: 70 },
  { id: "confirm", label: "Order Confirmation", sublabel: "Full summary emailed to customer", icon: "📧", color: "#0ea5e9", x: 50, y: 88 },
];

const edges = [
  { from: "checkout", to: "upsell" },
  { from: "upsell", to: "decision" },
  { from: "decision", to: "accept", label: "Yes" },
  { from: "decision", to: "decline", label: "No" },
  { from: "accept", to: "charge" },
  { from: "decline", to: "downsell" },
  { from: "downsell", to: "charge", label: "Yes" },
  { from: "downsell", to: "confirm", label: "No" },
  { from: "charge", to: "confirm" },
];

export default function UpsellFlow() {
  const [hovered, setHovered] = useState(null);
  const getNode = (id) => nodes.find((n) => n.id === id);

  return (
    <div style={{
      background: "linear-gradient(160deg, #0a0a1a 0%, #0f1729 50%, #0a0a1a 100%)",
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", padding: "36px 16px",
      fontFamily: "'Georgia', 'Times New Roman', serif",
    }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 10, letterSpacing: "0.35em", color: "#f59e0b", textTransform: "uppercase", marginBottom: 6 }}>
          Post-Checkout Flow
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "#f8fafc", margin: 0 }}>
          1-Click Upsell Funnel
        </h1>
        <p style={{ color: "#64748b", marginTop: 6, fontSize: 12, fontStyle: "italic" }}>
          Hover nodes to explore each step
        </p>
      </div>

      <div style={{ position: "relative", width: "100%", maxWidth: 520, height: 620 }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}
          viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L0,7 L7,3.5 z" fill="#334155" />
            </marker>
            <marker id="arrHot" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L0,7 L7,3.5 z" fill="#f59e0b" />
            </marker>
          </defs>
          {edges.map((edge, i) => {
            const f = getNode(edge.from), t = getNode(edge.to);
            if (!f || !t) return null;
            const isHot = hovered === edge.from || hovered === edge.to;
            const mx = (f.x + t.x) / 2, my = (f.y + t.y) / 2;
            return (
              <g key={i}>
                <line x1={`${f.x}%`} y1={`${f.y}%`} x2={`${t.x}%`} y2={`${t.y}%`}
                  stroke={isHot ? "#f59e0b" : "#1e293b"}
                  strokeWidth={isHot ? "0.6" : "0.35"}
                  markerEnd={isHot ? "url(#arrHot)" : "url(#arr)"}
                  style={{ transition: "all 0.25s" }} />
                {edge.label && (
                  <text x={`${mx + 2}%`} y={`${my}%`} textAnchor="middle"
                    fill={isHot ? "#f59e0b" : "#475569"} fontSize="2.5"
                    fontFamily="Georgia, serif" style={{ transition: "fill 0.25s" }}>
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {nodes.map((node) => {
          const isHot = hovered === node.id;
          return (
            <div key={node.id}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: "absolute", left: `${node.x}%`, top: `${node.y}%`,
                transform: `translate(-50%, -50%) scale(${isHot ? 1.07 : 1})`,
                transition: "transform 0.2s", cursor: "pointer", zIndex: isHot ? 10 : 2,
                width: node.isDiamond ? 120 : 155,
              }}>
              {node.isDiamond ? (
                <div style={{ position: "relative", width: 120, height: 52 }}>
                  <div style={{
                    position: "absolute", inset: 0,
                    background: isHot ? `${node.color}20` : "rgba(10,10,26,0.95)",
                    border: `2px solid ${isHot ? node.color : "#1e293b"}`,
                    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                    boxShadow: isHot ? `0 0 18px ${node.color}55` : "none",
                    transition: "all 0.25s",
                  }} />
                  <div style={{
                    position: "absolute", inset: 0, display: "flex",
                    alignItems: "center", justifyContent: "center",
                  }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: isHot ? node.color : "#cbd5e1", transition: "color 0.25s" }}>
                      {node.label}
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{
                  background: isHot ? `${node.color}15` : "rgba(10,10,26,0.92)",
                  border: `1.5px solid ${isHot ? node.color : "#1e293b"}`,
                  borderRadius: 10, padding: "9px 12px",
                  display: "flex", alignItems: "center", gap: 9,
                  boxShadow: isHot ? `0 0 22px ${node.color}44` : "0 2px 16px rgba(0,0,0,0.5)",
                  transition: "all 0.25s",
                }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: "50%",
                    background: `${node.color}20`, border: `1.5px solid ${node.color}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, flexShrink: 0,
                  }}>
                    {node.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#f1f5f9", lineHeight: 1.3 }}>
                      {node.label}
                    </div>
                    {isHot && (
                      <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2, lineHeight: 1.4 }}>
                        {node.sublabel}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 8, flexWrap: "wrap", justifyContent: "center" }}>
        {[["#10b981","Accepted / Success"],["#ef4444","Declined"],["#6366f1","Decision"],["#f59e0b","Key Step"]].map(([color, label]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
            <span style={{ color: "#475569", fontSize: 11 }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
