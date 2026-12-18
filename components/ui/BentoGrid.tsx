"use client";

import { useState } from "react";
import { Network, ShieldCheck, Award } from "lucide-react";
import SubnetVisualizer from "./SubnetVisualizer";
import { usePortfolioTheme } from "./ThemeProvider";

export default function BentoGrid() {
  const [activeCategory, setActiveCategory] = useState<"network" | "software" | "hardware" | "tools">("network");
  const { effectiveAccent } = usePortfolioTheme();

  const skillsMatrix = {
    network: {
      title: "Networking & Infrastructure",
      desc: "CCNA routing and switching labs, multi-VLAN topologies, and field switch commissioning.",
      items: [
        { name: "Cisco IOS CLI", level: "CCNA Lab", desc: "Configuring ISR routers and Catalyst switches" },
        { name: "VLANs & 802.1Q", level: "Proficient", desc: "Trunking and Router-on-a-Stick inter-VLAN routing" },
        { name: "HSRP v2", level: "CCNA Lab", desc: "Gateway redundancy with tuned timers and preemption" },
        { name: "NAT & PAT", level: "CCNA Lab", desc: "Inside source static and overload address translation" },
        { name: "Extended ACLs", level: "CCNA Lab", desc: "Layer 3 and Layer 4 packet filtering and traffic policing" },
        { name: "Subnetting (IPv4/IPv6)", level: "Proficient", desc: "VLSM, binary masks, and address allocation" },
        { name: "Cisco Packet Tracer", level: "Proficient", desc: "Multi-site campus network lab topologies" },
        { name: "Port Security", level: "CCNA Lab", desc: "Sticky MAC learning and violation shutdown" },
      ],
    },
    software: {
      title: "Software & Web Engineering",
      desc: "Full-stack web engineering, offline-first PWAs, and validated API contracts.",
      items: [
        { name: "TypeScript / JavaScript", level: "Shipped", desc: "Strict type models and async web architecture" },
        { name: "Next.js (App Router)", level: "Shipped", desc: "Server components, route handlers, static export" },
        { name: "React 18 / 19", level: "Shipped", desc: "Hooks, concurrent rendering, offline-first PWAs" },
        { name: "Python & FastAPI", level: "Shipped", desc: "Async subprocess supervisors, SSE streaming, CLI tools" },
        { name: "REST APIs & Zod", level: "Shipped", desc: "Input sanitization and schema validation" },
        { name: "PostgreSQL & SQLite", level: "Proficient", desc: "Relational persistence, spatial indexing, WAL mode" },
        { name: "Tailwind CSS & Motion", level: "Shipped", desc: "Design systems, responsive tokens, Framer Motion UI" },
        { name: "DevTools & Lighthouse", level: "Proficient", desc: "Performance profiling and accessibility audits" },
        { name: "Java", level: "Foundational", desc: "Object-oriented design patterns and algorithms" },
      ],
    },
    hardware: {
      title: "Systems & Hardware Diagnostics",
      desc: "Hands-on CompTIA A+ hardware repair, Cisco field deployments, and structured cabling.",
      items: [
        { name: "PC, Printer & UPS Servicing", level: "Field Proven", desc: "Workstation, printer, PSU, and UPS backup fault repair" },
        { name: "Cisco Switch & Radio Setup", level: "Field Proven", desc: "Installing Cisco switches, unmanaged switches, and wireless radios" },
        { name: "RJ45 Crimping & Cabling", level: "Field Proven", desc: "Connector termination, Cat5e/Cat6 runs, and link testing" },
        { name: "CompTIA A+ Diagnostics", level: "Certified", desc: "Motherboard, CPU, RAM, and storage fault isolation" },
        { name: "Linux System Admin", level: "Proficient", desc: "Mint/Ubuntu process management and bash scripting" },
        { name: "Endpoint Hardening", level: "Proficient", desc: "BIOS/UEFI setup, disk partitioning, and OS recovery" },
      ],
    },
    tools: {
      title: "DevOps & Diagnostics",
      desc: "CI/CD workflows, container tooling, and packet-level traffic analysis.",
      items: [
        { name: "Git & GitHub Actions", level: "Shipped", desc: "Branching, PR automation, and static deployment" },
        { name: "Wireshark / tcpdump", level: "Proficient", desc: "Packet inspection, DNS/ARP/TCP troubleshooting" },
        { name: "Docker & Linux Containers", level: "Proficient", desc: "Isolated dev environments and port mapping" },
        { name: "Cloudflare Tunnels", level: "Dev Tunneling", desc: "HTTPS tunneling for local services and remote testing" },
      ],
    },
  };

  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl sm:text-5xl font-display font-extrabold uppercase tracking-tight">
            Technical Matrix &amp; Credentials
          </h2>
          <p className="mt-3 text-base max-w-[60ch]" style={{ color: "var(--theme-muted)" }}>
            Dual-competency stack spanning full-stack web applications, CCNA networking labs, and field hardware diagnostics.
          </p>
        </div>
        <a
          href="https://kiinnggss.github.io/isaac-netops-portfolio/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full neo-pill text-xs font-bold inline-flex items-center gap-2 hover:opacity-85 transition-opacity"
        >
          <Network className="w-3.5 h-3.5" style={{ color: effectiveAccent }} />
          <span>NetOps &amp; Hardware Portfolio</span>
        </a>
      </div>

      {/* Compact Verified Certifications Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="neo-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center border-2 shrink-0"
            style={{
              backgroundColor: "var(--theme-surface-alt)",
              borderColor: "var(--theme-border)",
            }}
          >
            <ShieldCheck className="w-5 h-5" style={{ color: effectiveAccent }} />
          </div>
          <div>
            <div className="text-sm font-display font-extrabold uppercase tracking-wide">
              CompTIA A+ Certified
            </div>
            <div className="text-xs font-mono-tech" style={{ color: "var(--theme-muted)" }}>
              Hardware &amp; Systems Diagnostics
            </div>
          </div>
        </div>

        <div className="neo-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center border-2 shrink-0"
            style={{
              backgroundColor: "var(--theme-surface-alt)",
              borderColor: "var(--theme-border)",
            }}
          >
            <Network className="w-5 h-5" style={{ color: effectiveAccent }} />
          </div>
          <div>
            <div className="text-sm font-display font-extrabold uppercase tracking-wide">
              Cisco CCNA 200-301
            </div>
            <div className="text-xs font-mono-tech" style={{ color: "var(--theme-muted)" }}>
              Candidate · Enterprise Routing
            </div>
          </div>
        </div>

        <div className="neo-card rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center border-2 shrink-0"
            style={{
              backgroundColor: "var(--theme-surface-alt)",
              borderColor: "var(--theme-border)",
            }}
          >
            <Award className="w-5 h-5" style={{ color: effectiveAccent }} />
          </div>
          <div>
            <div className="text-sm font-display font-extrabold uppercase tracking-wide">
              New Horizons Certified
            </div>
            <div className="text-xs font-mono-tech" style={{ color: "var(--theme-muted)" }}>
              Systems &amp; Networking Track
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Skills Matrix */}
      <div className="neo-card rounded-3xl p-6 sm:p-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-xl font-display font-extrabold uppercase tracking-wide">
              {skillsMatrix[activeCategory].title}
            </h3>
            <p className="text-xs mt-1" style={{ color: "var(--theme-muted)" }}>
              {skillsMatrix[activeCategory].desc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "network", label: "Cisco & Networking" },
                { id: "software", label: "Web & APIs" },
                { id: "hardware", label: "Hardware & OS" },
                { id: "tools", label: "DevOps & Tools" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === tab.id ? "neo-btn-primary" : "neo-pill hover:opacity-80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {skillsMatrix[activeCategory].items.map((skill) => (
            <div
              key={skill.name}
              className="p-4 rounded-2xl border-2 transition-transform hover:-translate-y-0.5"
              style={{
                backgroundColor: "var(--theme-surface-alt)",
                borderColor: "var(--theme-border)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-sm font-bold">{skill.name}</span>
                <span
                  className="text-[10px] font-mono-tech font-bold px-2 py-0.5 rounded-full border"
                  style={{
                    backgroundColor: "var(--theme-surface)",
                    color: effectiveAccent,
                    borderColor: "var(--theme-border)",
                  }}
                >
                  {skill.level}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--theme-muted)" }}>
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive IPv4 Subnet Calculator */}
      <div>
        <SubnetVisualizer />
      </div>
    </section>
  );
}
