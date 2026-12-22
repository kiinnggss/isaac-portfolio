"use client";

import Image, { type StaticImageData } from "next/image";
import { type ProjectData } from "./ProjectModal";
import ccnaWorkbenchPreview from "@/public/images/projects/ccna-workbench.webp";
import framereadPreview from "@/public/images/projects/frameread.webp";
import carPullPreview from "@/public/images/projects/car-pull.webp";
import videoDownloaderPreview from "@/public/images/projects/video-downloader.webp";
import ciscoTopologyPreview from "@/public/images/projects/cisco-network-topology.webp";
import hoffenheimPreview from "@/public/images/projects/hoffenheim-tech-platforms.webp";
import antigravityMobilePreview from "@/public/images/projects/antigravity-mobile.webp";
import sabbathLightPreview from "@/public/images/projects/sabbath-light.webp";
import narcWebsitePreview from "@/public/images/projects/narc-website.webp";

interface ProjectPreviewProps {
  project: ProjectData;
  compact?: boolean;
  onClick?: () => void;
}

const SCREENSHOT_MAP: Record<
  string,
  { img: StaticImageData; domain: string; alt: string; framedMobile?: boolean }
> = {
  "ccna-workbench": {
    img: ccnaWorkbenchPreview,
    domain: "kiinnggss.github.io/ccna-workbench",
    alt: "CCNA Workbench browser Cisco Packet Tracer studio and 200-301 v1.1 academy preview",
  },
  frameread: {
    img: framereadPreview,
    domain: "kiinnggss.github.io/frameread",
    alt: "FrameRead offline-first editorial EPUB and PDF PWA e-reader preview",
  },
  "car-pull": {
    img: carPullPreview,
    domain: "kiinnggss.github.io/car-pull",
    alt: "CAR PULL peer-to-peer commuter ridesharing application preview",
    framedMobile: true,
  },
  "video-downloader": {
    img: videoDownloaderPreview,
    domain: "kiinnggss.prod.page",
    alt: "Crystal Media Engine batch video and audio downloader interface preview",
  },
  "cisco-network-topology": {
    img: ciscoTopologyPreview,
    domain: "github.com/kiinnggss/ccna-interactive-hub",
    alt: "CCNA 200-301 Master Hub interactive networking and Packet Tracer lab preview",
  },
  "hoffenheim-tech-platforms": {
    img: hoffenheimPreview,
    domain: "iamfit.ng",
    alt: "I Am Fit (iamfit.ng) live production client web platform preview",
  },
  "antigravity-mobile": {
    img: antigravityMobilePreview,
    domain: "github.com/kiinnggss/joyboy_sys",
    alt: "Google Antigravity Mobile Controller PWA access screen preview",
  },
  "sabbath-light": {
    img: sabbathLightPreview,
    domain: "kiinnggss.github.io/sabbath-light",
    alt: "Sabbath Light SDA worship and hymnal companion PWA preview",
  },
  "narc-website": {
    img: narcWebsitePreview,
    domain: "kiinnggss.github.io/narc-website",
    alt: "Nigerian Action Rangers Corps informational portal and registration website preview",
  },
};

export default function ProjectPreview({ project, compact = false, onClick }: ProjectPreviewProps) {
  const screenshot = SCREENSHOT_MAP[project.id];
  const domainLabel = screenshot?.domain || project.id;

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl overflow-hidden border ${onClick ? "cursor-pointer" : ""}`}
      style={{
        borderColor: "var(--theme-border)",
        borderWidth: "var(--theme-border-width)",
        backgroundColor: "var(--theme-console-bg)",
      }}
    >
      <div
        className="px-3.5 py-2 flex items-center justify-between gap-2 border-b"
        style={{
          backgroundColor: "var(--theme-surface-alt)",
          borderColor: "var(--theme-border)",
          color: "var(--theme-ink)",
        }}
      >
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <span
          className="px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech font-semibold truncate border"
          style={{
            backgroundColor: "var(--theme-surface)",
            borderColor: "var(--theme-border)",
            color: "var(--theme-muted)",
          }}
        >
          {domainLabel}
        </span>
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: "var(--theme-accent)" }}
        />
      </div>

      <div className={`relative w-full overflow-hidden ${compact ? "aspect-[21/9]" : "aspect-[16/9]"}`}>
        {screenshot ? (
          screenshot.framedMobile ? (
            <div
              className="w-full h-full flex items-center justify-center p-3"
              style={{
                backgroundColor: "var(--theme-console-bg)",
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            >
              <div className="relative h-full aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <Image
                  src={screenshot.img}
                  alt={screenshot.alt}
                  fill
                  sizes="(max-width: 1024px) 60vw, 260px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          ) : (
            <Image
              src={screenshot.img}
              alt={screenshot.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs font-mono-tech opacity-60">
            {project.title}
          </div>
        )}
      </div>
    </div>
  );
}
