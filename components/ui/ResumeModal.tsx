"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Printer, ShieldCheck, GraduationCap } from "lucide-react";
import { getAssetPath } from "@/lib/paths";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#090d16]/75 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-4xl max-h-[90vh] neo-card rounded-2xl overflow-hidden flex flex-col z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Toolbar */}
            <div
              className="p-4 sm:p-5 border-b-2 neo-console border-x-0 border-t-0 flex items-center justify-between"
              style={{ borderColor: "var(--theme-border)" }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono-tech font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: "var(--theme-accent)",
                    color: "var(--theme-accent-text)",
                  }}
                >
                  Curriculum Vitae
                </span>
                <span className="text-xs opacity-75 hidden sm:inline font-mono-tech">
                  Gbodimowo Isaac / Verified Specification
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 hover:bg-white/20 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Print</span>
                </button>

                <a
                  href={getAssetPath("/Gbodimowo_Isaac_Resume.pdf")}
                  target="_blank"
                  download="Gbodimowo_Isaac_Resume.pdf"
                  className="px-3.5 py-1.5 rounded-lg neo-btn-primary text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg bg-white/10 border border-white/15 hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Document Body */}
            <div
              className="resume-print-surface p-6 sm:p-10 overflow-y-auto space-y-8"
              style={{ backgroundColor: "var(--theme-surface)", color: "var(--theme-ink)" }}
            >
              {/* Document Header */}
              <div className="border-b-2 pb-6" style={{ borderColor: "var(--theme-border)" }}>
                <div
                  className="text-[11px] font-mono-tech font-bold uppercase tracking-wider mb-1"
                  style={{ color: "var(--theme-accent)" }}
                >
                  Candidate Profile
                </div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold">
                  GBODIMOWO ISAAC
                </h1>
                <div className="text-sm font-semibold mt-1" style={{ color: "var(--theme-ink)" }}>
                  Software Engineer & Network Systems Specialist
                </div>
                <div
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-tech mt-2.5"
                  style={{ color: "var(--theme-muted)" }}
                >
                  <span>Lagos, Nigeria</span>
                  <span>/</span>
                  <a
                    href="mailto:isaacgbodimowo@gmail.com"
                    className="hover:underline font-semibold"
                    style={{ color: "var(--theme-accent)" }}
                  >
                    isaacgbodimowo@gmail.com
                  </a>
                  <span>/</span>
                  <span>09054839629</span>
                  <span>/</span>
                  <a
                    href="https://github.com/kiinnggss"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline font-semibold"
                    style={{ color: "var(--theme-accent)" }}
                  >
                    github.com/kiinnggss
                  </a>
                </div>
              </div>

              {/* Executive Summary */}
              <div>
                <h2
                  className="text-xs font-mono-tech font-bold uppercase tracking-wider mb-2"
                  style={{ color: "var(--theme-muted)" }}
                >
                  Professional Summary
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--theme-ink)" }}>
                  Dual-competency engineer bridging full-stack software development with enterprise Cisco network routing and hardware-level diagnostics. Experienced in building responsive TypeScript and Next.js platforms, designing high-availability network topologies (HSRP, Router-on-a-Stick, extended ACLs), and conducting CompTIA A+ certified fault isolation.
                </p>
              </div>

              {/* Education & Certifications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div
                  className="p-4 rounded-xl border"
                  style={{
                    backgroundColor: "var(--theme-surface-alt)",
                    borderColor: "var(--theme-border)",
                  }}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold mb-2">
                    <GraduationCap className="w-4 h-4" style={{ color: "var(--theme-accent)" }} />
                    <span>Education</span>
                  </div>
                  <div className="text-sm font-bold">
                    B.Sc. in Computer Science
                  </div>
                  <div className="text-xs" style={{ color: "var(--theme-muted)" }}>
                    Babcock University, Nigeria · 2021 - 2025
                  </div>
                  <p className="text-xs mt-2 leading-relaxed" style={{ color: "var(--theme-muted)" }}>
                    Rigorous curriculum covering data structures, algorithm design, relational database models, operating systems, and computer networks.
                  </p>
                </div>

                <div
                  className="p-4 rounded-xl border"
                  style={{
                    backgroundColor: "var(--theme-surface-alt)",
                    borderColor: "var(--theme-border)",
                  }}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold mb-2">
                    <ShieldCheck className="w-4 h-4" style={{ color: "var(--theme-accent)" }} />
                    <span>Verified Certifications</span>
                  </div>
                  <div className="space-y-1.5 text-xs" style={{ color: "var(--theme-ink)" }}>
                    <div>
                      <strong>CompTIA A+ Certified</strong> (Hardware & Diagnostics)
                    </div>
                    <div>
                      <strong>Cisco CCNA 200-301 Candidate</strong> (Enterprise Routing)
                    </div>
                    <div>
                      <strong>New Horizons Technical Certification</strong> (Networking)
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Experience */}
              <div>
                <h2
                  className="text-xs font-mono-tech font-bold uppercase tracking-wider mb-4"
                  style={{ color: "var(--theme-muted)" }}
                >
                  Experience
                </h2>
                <div className="space-y-5">
                  <div className="border-l-2 pl-4 py-1" style={{ borderColor: "var(--theme-accent)" }}>
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="text-sm font-bold">
                        IT &amp; Network Infrastructure Support (NYSC)
                      </h3>
                      <span className="text-xs font-mono-tech" style={{ color: "var(--theme-muted)" }}>
                        2026 - Present · Ogun State, Nigeria
                      </span>
                    </div>
                    <div className="text-xs font-semibold" style={{ color: "var(--theme-accent)" }}>
                      Tosett Agro Allied Industry
                    </div>
                    <ul className="mt-2 space-y-1 text-xs leading-relaxed list-disc list-inside" style={{ color: "var(--theme-ink)" }}>
                      <li>Diagnosed and repaired desktop computers, office printers, and UPS power backup units.</li>
                      <li>Installed and commissioned Cisco switches, unmanaged switches, and wireless radios across site facilities.</li>
                      <li>Terminated RJ45 connectors, crimped structured cabling runs, and verified physical-layer links.</li>
                    </ul>
                  </div>

                  <div className="border-l-2 pl-4 py-1" style={{ borderColor: "var(--theme-border)" }}>
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="text-sm font-bold">
                        Computer Science &amp; Programming Instructor
                      </h3>
                      <span className="text-xs font-mono-tech" style={{ color: "var(--theme-muted)" }}>
                        2025 · Lagos, Nigeria
                      </span>
                    </div>
                    <div className="text-xs font-semibold" style={{ color: "var(--theme-accent)" }}>
                      Edkints International School
                    </div>
                    <ul className="mt-2 space-y-1 text-xs leading-relaxed list-disc list-inside" style={{ color: "var(--theme-ink)" }}>
                      <li>Taught core programming foundations, logic constructs, and Python algorithmic thinking.</li>
                      <li>Guided students in hands-on computer hardware assembly, peripherals setup, and basic troubleshooting.</li>
                    </ul>
                  </div>

                  <div className="border-l-2 pl-4 py-1" style={{ borderColor: "var(--theme-border)" }}>
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="text-sm font-bold">Web Developer Intern</h3>
                      <span className="text-xs font-mono-tech" style={{ color: "var(--theme-muted)" }}>
                        2023 · Lagos, Nigeria
                      </span>
                    </div>
                    <div className="text-xs font-semibold" style={{ color: "var(--theme-accent)" }}>
                      Hoffenheim Tech
                    </div>
                    <ul className="mt-2 space-y-1 text-xs leading-relaxed list-disc list-inside" style={{ color: "var(--theme-ink)" }}>
                      <li>Contributed to building and shipping production client web platforms including iamfit.ng with responsive layouts.</li>
                      <li>Engineered backend API integrations, data intake forms, and webhook handlers with Zod schema validation.</li>
                      <li>Collaborated on system maintenance, hardware servicing, and client handover documentation.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Featured Systems & Projects */}
              <div>
                <h2
                  className="text-xs font-mono-tech font-bold uppercase tracking-wider mb-4"
                  style={{ color: "var(--theme-muted)" }}
                >
                  Featured Systems & Architecture
                </h2>
                <div className="space-y-3">
                  <div
                    className="p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--theme-surface-alt)",
                      borderColor: "var(--theme-border)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="text-sm font-bold">
                        Crystal: Mobile Video Downloader & Media Vault
                      </h3>
                      <span className="text-xs font-mono-tech font-semibold" style={{ color: "var(--theme-accent)" }}>
                        FastAPI / React 19 / yt-dlp / SSE / HTTP 206
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--theme-muted)" }}>
                      Mobile-first video stream inspector and downloader with translucent crystal glassmorphism. Uses background worker threads, sub-50ms SSE live transfer telemetry (speed, ETA, byte counters), seekable HTTP 206 byte-range media streaming, and a PIN-secured private vault.
                    </p>
                  </div>
                  <div
                    className="p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--theme-surface-alt)",
                      borderColor: "var(--theme-border)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="text-sm font-bold">
                        Google Antigravity Mobile Controller & Voice Assistant
                      </h3>
                      <span className="text-xs font-mono-tech font-semibold" style={{ color: "var(--theme-accent)" }}>
                        FastAPI / PWA / Web Speech / SSE
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--theme-muted)" }}>
                      Mobile Progressive Web App and streaming supervisor driving host CLI agents over Cloudflare HTTPS tunnels. Includes real-time speech dictation and synthesis, an async subprocess runner with pipe deadlock mitigation, and a live slide-up terminal drawer.
                    </p>
                  </div>
                  <div
                    className="p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--theme-surface-alt)",
                      borderColor: "var(--theme-border)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="text-sm font-bold">
                        CAR PULL: Distributed Transit & Carpooling
                      </h3>
                      <span className="text-xs font-mono-tech font-semibold" style={{ color: "var(--theme-accent)" }}>
                        Next.js / TypeScript / Geospatial
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--theme-muted)" }}>
                      High-congestion ridesharing platform matching commuters across arterial Lagos corridors with sub-45ms spatial polygon indexing, route-split pricing, and dark-mode mobile cockpit.
                    </p>
                  </div>
                  <div
                    className="p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--theme-surface-alt)",
                      borderColor: "var(--theme-border)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="text-sm font-bold">
                        Enterprise Cisco Network & Defense Topology
                      </h3>
                      <span className="text-xs font-mono-tech font-semibold" style={{ color: "var(--theme-accent)" }}>
                        Cisco IOS / HSRP v2 / 802.1Q / ACLs
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--theme-muted)" }}>
                      Multi-VLAN fault-tolerant infrastructure simulated in Cisco Packet Tracer with Router-on-a-Stick, sub-3s HSRP gateway failover, dynamic NAT overload (PAT), and port security.
                    </p>
                  </div>
                </div>
              </div>

              {/* Technical Skills Matrix */}
              <div>
                <h2
                  className="text-xs font-mono-tech font-bold uppercase tracking-wider mb-3"
                  style={{ color: "var(--theme-muted)" }}
                >
                  Technical Competencies
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div
                    className="p-3 rounded-lg border"
                    style={{
                      backgroundColor: "var(--theme-surface-alt)",
                      borderColor: "var(--theme-border)",
                    }}
                  >
                    <div className="font-semibold mb-1">Networking & Protocols</div>
                    <div className="leading-relaxed" style={{ color: "var(--theme-muted)" }}>
                      Cisco IOS, HSRP v2, 802.1Q VLANs, Extended ACLs, NAT/PAT, Subnetting (VLSM), Packet Tracer
                    </div>
                  </div>

                  <div
                    className="p-3 rounded-lg border"
                    style={{
                      backgroundColor: "var(--theme-surface-alt)",
                      borderColor: "var(--theme-border)",
                    }}
                  >
                    <div className="font-semibold mb-1">Web Architecture</div>
                    <div className="leading-relaxed" style={{ color: "var(--theme-muted)" }}>
                      TypeScript, Next.js, React 19, FastAPI, REST APIs, SSE, Tailwind CSS, Node.js
                    </div>
                  </div>

                  <div
                    className="p-3 rounded-lg border"
                    style={{
                      backgroundColor: "var(--theme-surface-alt)",
                      borderColor: "var(--theme-border)",
                    }}
                  >
                    <div className="font-semibold mb-1">Systems & Diagnostics</div>
                    <div className="leading-relaxed" style={{ color: "var(--theme-muted)" }}>
                      CompTIA A+ fault isolation, Linux Mint/Ubuntu, Async Subprocesses, PostgreSQL, SQLite, Git, Shell scripting
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div
              className="p-4 border-t-2 flex items-center justify-between text-xs"
              style={{
                borderColor: "var(--theme-border)",
                backgroundColor: "var(--theme-surface-alt)",
                color: "var(--theme-muted)",
              }}
            >
              <span className="font-mono-tech">Verified Candidate Specification / Lagos, Nigeria</span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg neo-btn-primary font-bold cursor-pointer"
              >
                Close Document
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
