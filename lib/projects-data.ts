import { type ProjectData } from "@/components/ui/ProjectModal";

export const featuredProjects: ProjectData[] = [
  {
    id: "ccna-workbench",
    title: "CCNA Workbench: Browser Cisco Packet Tracer & 200-301 v1.1 Academy",
    subtitle: "Full 31-device Cisco Packet Tracer simulator, 10 cable types, 7-layer OSI simulation mode, and interactive CCNA academy",
    category: "Network Simulation & Interactive Learning PWA",
    summary:
      "An offline-first Progressive Web App fusing a full browser-native Cisco Packet Tracer simulator with an academic CCNA 200-301 v1.1 learning platform. Learners study network topologies, the 7-layer OSI model, VLANs, Rapid PVST+ v1.1 guards, OSPFv2, DHCP/DNS/HTTP services, Extended ACLs, Terraform, and AI in NetOps with inline Mastery Checkpoints, then tap straight from any lesson into Packet Tracer to wire 31 Cisco routers, switches, hubs, wireless APs, ASA firewalls, PCs, laptops, printers, and servers across 10 cable types and trace packets hop-by-hop.",
    tags: [
      "React 18",
      "TypeScript",
      "Vite PWA",
      "Cisco Packet Tracer Engine",
      "Cisco IOS CLI",
      "OSI Simulation",
      "CCNA 200-301 v1.1",
      "Tailwind CSS",
    ],
    metrics: [
      { label: "Packet Tracer", value: "31 Devices", detail: "Routers, switches, hubs, WLC, ASA, PCs, printers & servers" },
      { label: "Cabling & Physics", value: "10 Cables", detail: "Console, straight, crossover, fiber, serial DCE/DTE & Wi-Fi" },
      { label: "Exam Bank", value: "60 Items", detail: "Weighted 200-301 v1.1 timed mock + 9 guided labs" },
    ],
    highlights: [
      "Full Cisco Packet Tracer device tray (Network Devices: Routers, Switches, Hubs, Wireless, Security, WAN; End Devices: Desktop PC, Laptop, Server, Printer, IP Phone, Tablet, Smartphone, TV) with 1:1 canvas dragging and pluggable hardware modules.",
      "Authentic Physical power switches, Config GUI, stateful 10-mode Cisco IOS CLI, End Device Desktop (IP Config with live DHCP DORA, Command Prompt ping/tracert/arp, RS-232 Console Terminal, Web Browser), and Server-PT HTTP/DHCP/DNS services.",
      "Realtime and Simulation Modes with animated PDU envelopes, protocol event filters, Capture/Forward stepping, and a 7-layer OSI Inbound/Outbound PDU header inspector.",
      "Academic CCNA 200-301 v1.1 curriculum modeled on Cisco Skills for All and Brilliant/zyBooks with inline Check-Your-Understanding quizzes and one-tap deep links into 9 auto-graded Packet Tracer labs.",
    ],
    topology: [
      "Packet Tracer Simulation Engine: Multi-hop L1-L7 path resolver enforcing cable pinouts, power states, VLAN isolation, gateway routing, ACL filtering, ARP caching, and DHCP DORA leases.",
      "IOS CLI State Machine: 10 Cisco IOS execution modes with tab completion, context help, direct submode switching, and live running-config generation.",
      "Offline PWA Delivery: Zero-backend Vite + Workbox service worker deployed on GitHub Pages with LocalStorage mastery persistence.",
    ],
    protocols: [
      "IEEE 802.1Q VLAN tagging, Rapid PVST+ with v1.1 Root Guard, Loop Guard, and BPDU Guard",
      "ARP resolution, ICMP Echo, DHCPv4 DORA, DNS A-records, HTTP/1.1 Server-PT",
      "Single-area OSPFv2, Longest Prefix Match (LPM), Extended IPv4 ACLs, SSHv2, RESTCONF/NETCONF",
    ],
    cliSnippet: `! CCNA Workbench — Multi-Device Cisco IOS & Packet Tracer Lab
enable
configure terminal
spanning-tree mode rapid-pvst
spanning-tree vlan 1 priority 4096
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk native vlan 99
 spanning-tree guard root
end`,
    demoLink: "https://kiinnggss.github.io/ccna-workbench/",
    codeLink: "https://github.com/kiinnggss/ccna-workbench",
  },
  {
    id: "frameread",
    title: "FrameRead: Offline-First Editorial PWA E-Reader",
    subtitle: "Direct EPUB/PDF engines, Living Story Bible X-Ray, Story Audiobook with vibe-matched soundtrack, and 3-tier scene visualization",
    category: "Progressive Web App & Digital Publishing",
    summary:
      "An offline-first Progressive Web App e-reader for .epub and .pdf files built for Android mobile and desktop with zero backend. Combines direct epubjs continuous-scroll rendering and high-DPI pdfjs-dist TextLayer alignment with a spoiler-safe Living Story Bible (single-tap Entity X-Ray and book-wide Deep Sync across Chapters 1..N), a Story Audiobook player with a dual-deck vibe-matched MP3 soundtrack and Studio Female/Male cloud voices, local folder auto-sync, offline Web Share Target intake, and a context-ranked dictionary.",
    tags: [
      "React 18",
      "TypeScript",
      "Vite PWA",
      "Tailwind CSS",
      "epubjs",
      "pdfjs-dist",
      "IndexedDB",
      "Compromise NLP",
      "Framer Motion",
    ],
    metrics: [
      { label: "Offline Core", value: "100% Local", detail: "IndexedDB blobs, Story Bible, bookmarks, highlights, and notes" },
      { label: "Story Audio", value: "Dual-Deck", detail: "6 streamed mood loops (~254 KB each), auto-ducking, Studio TTS" },
      { label: "Entity X-Ray", value: "Ch. 1..N", detail: "Spoiler-safe character/place lookup grounded in book passages" },
    ],
    highlights: [
      "Direct epubjs continuous-scroll controller and high-DPI pdfjs-dist renderer with theme-aware warm brass-gold styling (Paper, Sepia, OLED Obsidian), zero-flash dark mode startup, 3-color highlights with notes, 1-tap bookmarks, and remaining reading time.",
      "Living Story Bible and single-tap Entity X-Ray: annotates characters and places inside EPUB chapters with dotted underlines, detects word-like character names across Chapters 1..N, and runs grounded Deep Sync without spoiling unread chapters.",
      "Story Audiobook with vibe-matched soundtrack: streams 6 lightweight seamless MP3 mood loops (warm, mystery, dread, action, melancholy, wonder) through two native audio decks with 3.2-second crossfades, 45-second mood cooldown, speech auto-ducking, lock-screen Media Session controls, and Studio Female/Male voices via Pollinations or Gemini TTS.",
      "Native PWA file pipeline: persistent FileSystemDirectoryHandle recursive folder sync with signature deduplication, offline Service Worker POST /share-target capture into IndexedDB, lazy offline audio loop caching, and window.launchQueue OS Open-With support.",
      "Context-ranked dictionary using compromise NLP on the surrounding sentence to prioritize matching parts of speech via FreeDictionaryAPI with automatic dictionaryapi.dev fallback and offline IndexedDB caching.",
      "Resilient 3-tier Visualize Scene companion and Book Dossier with offline scene breakdown, Book Visual Memory continuity across pinned Characters and Locations, Flux rendering with AI Horde fallback, Wikimedia Commons references, and an artwork cache cleaner in Settings.",
    ],
    topology: [
      "Client Shell: Unified brass-gold editorial React + Tailwind PWA with dark-mode Library tray, Book Dossier, 4-level Android Back history stack, and pre-paint theme boot script.",
      "Document & Story Engines: Direct epubjs continuous-scroll iframe controller, pdfjs-dist high-DPI TextLayer engine, and book-wide local RAG Story Bible indexer.",
      "Audio Layer: Dual-deck native HTMLAudioElement mood mixer (hardware-decoded 64 kbps MP3 loops) paired with prefetching Studio cloud TTS (Pollinations/Gemini) and Web Speech fallback.",
      "Offline Persistence & SW: IndexedDB (frameread-db) for binaries, highlights, bookmarks, Story Bible, and settings; custom injectManifest Workbox worker handling POST /share-target and CacheFirst audio loops.",
    ],
    protocols: [
      "File System Access API (showDirectoryPicker, queryPermission) and Launch Queue API (file_handlers)",
      "Web Share Target API (POST multipart/form-data /share-target) and Media Session API lock-screen controls",
      "Pollinations Audio (gen.pollinations.ai/audio) and Gemini 2.5 Flash TTS (PCM16 -> WAV) with Web Speech fallback",
      "FreeDictionaryAPI v1 -> dictionaryapi.dev v2 fallback, plus Pollinations Flux -> AI Horde -> Wikimedia Commons",
    ],
    cliSnippet: `// Offline Service Worker /share-target capture into IndexedDB
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method === "POST" && url.pathname.endsWith("/share-target")) {
    event.respondWith(handleOfflineShareTarget(event.request));
  }
});`,
    demoLink: "https://kiinnggss.github.io/frameread/",
    codeLink: "https://github.com/kiinnggss/frameread",
  },
  {
    id: "car-pull",
    title: "CAR PULL: Peer-to-Peer Transit & Carpooling",
    subtitle: "High-congestion distributed commuter ridesharing architecture for metropolitan Lagos",
    category: "Distributed Web Architecture",
    summary:
      "A commuter ridesharing platform tailored for the unique traffic realities of Lagos, Nigeria. The architecture addresses high corridor congestion along primary arterial highways (Third Mainland Bridge, Ikorodu Road corridor, and Lekki-Epe Expressway) by clustering commuters based on geospatial corridors, calculating automated route-split pricing, and optimizing vehicle occupancy.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Geospatial Indexing", "PostgreSQL", "Zustand", "TanStack Query"],
    metrics: [
      { label: "Corridor Indexing", value: "<45ms", detail: "Local benchmark on Lagos arterial routes" },
      { label: "Transit Split Heuristic", value: "4-Tier", detail: "Dynamic distance + traffic index" },
      { label: "Pooling Capacity", value: "4 Seats", detail: "Multi-passenger corridor occupancy model" },
    ],
    highlights: [
      "Real-time corridor matching algorithms connecting drivers with verified passengers travelling along identical arterial routes.",
      "Route-split pricing module calculating fair operational cost division based on distance intervals and peak Lagos congestion hours.",
      "Streamlined driver cockpit architecture featuring one-tap morning/evening route presets, sequential pickup itinerary with Google Maps waypoints, 5-minute arrival broadcast alerts, and one-tap curbside boarding verification with automated escrow release.",
      "Real-time peer chat with full-screen distraction-free thread mode, pinned live ride cockpit banner, touch swipe-to-reply gestures, and voice note simulation with waveform playback.",
      "Volt-Obsidian mobile UI architecture pairing Electric Volt Lime (#C8FF00), Pitch Obsidian (#0B0C0E), and Signal Amber (#FF9F0A) across full-bleed editorial portrait swipe cards, concentric-ring vector telemetry banners, and 2x2 Bento action matrices.",
      "Live vehicle progress telemetry bar with split-pill seat reservation triggers and dark editorial trust dossiers.",
    ],
    topology: [
      "Client Layer: Mobile & Web Next.js client with low-bandwidth offline caching.",
      "API & Routing Layer: Next.js App Router Edge Handlers with strict Zod contract enforcement.",
      "Spatial Computing Engine: Bounding-box corridor intersection matching driver paths with passenger pick-up clusters.",
      "Persistence Layer: PostgreSQL with spatial indices and indexed user trip history.",
    ],
    protocols: [
      "WebSocket / Server-Sent Events for live vehicle location pings",
      "JWT Authentication with strict refresh rotation",
      "Geospatial Haversine & corridor polygon containment queries",
      "Idempotent trip reservation transaction pipelines",
    ],
    cliSnippet: `// CAR PULL Corridor Distance & Fare Split Pipeline
export function calculateCorridorFare(baseKm: number, peakIndex: number, passengers: number): number {
  const baseRatePerKm = 180; // NGN per km base
  const trafficMultiplier = 1 + (peakIndex * 0.35);
  const totalCost = baseKm * baseRatePerKm * trafficMultiplier;
  const splitCost = totalCost / Math.max(1, passengers);
  return Math.round(splitCost);
}`,
    demoLink: "https://kiinnggss.github.io/car-pull/",
    codeLink: "https://github.com/kiinnggss/car-pull",
  },
  {
    id: "video-downloader",
    title: "Crystal: Bento Telemetry Studio & Private Media Vault",
    subtitle: "Bento command bar, sports telemetry speedometer, device-isolated PIN vault, and VLC M3U streaming",
    category: "Full-Stack Web & Media Streaming Architecture",
    summary:
      "A mobile-first video extraction and media management web application redesigned with a Bento Telemetry Studio aesthetic and progressive web app (PWA) installation. Synthesizing tactile frosted glass capsules, dark telemetry scorecards with electric lime speedometers, and obsidian command bars, Crystal pairs an asynchronous FastAPI backend with thread-isolated background workers, Server-Sent Events (SSE) telemetry broadcasting, HTTP 206 byte-range scrubbing, and a device-isolated PIN private vault with IndexedDB persistence and VLC playback.",
    tags: ["FastAPI", "React 19", "Python 3.12", "PWA", "yt-dlp", "Server-Sent Events", "Tailwind CSS", "HTTP 206 Streaming", "IndexedDB", "SQLite"],
    metrics: [
      { label: "Live Telemetry", value: "<50ms", detail: "Real-time SSE progress & speedometer gauges" },
      { label: "Streaming Protocol", value: "HTTP 206", detail: "Byte-range seekable media playback" },
      { label: "Test Coverage", value: "61 Tests", detail: "100% backend unit and vault pass rate" },
    ],
    highlights: [
      "Bento Telemetry Studio interface synthesizing Irma tactile frosted glass, Sports telemetry scorecards with electric lime speedometers, and Aveniq obsidian command bars.",
      "Hardware-isolated device PIN architecture allowing each connected client to configure, verify, and update its own security credentials independently.",
      "Direct device media import: streaming local phone videos and audio files into private storage with zero memory buffer overhead.",
      "Persistent device-local IndexedDB vault caching ensuring imported media remains stored locally on user hardware for instant offline access.",
      "Multi-selection vault toolbar supporting batch deletion and external media player integration for desktop and mobile players such as VLC and MX Player via authorized M3U playlists.",
      "Extractor patch engine and ad-filtering fallback parser overcoming outdated extractors and intrusive ad networks on video platforms.",
      "Progressive Web App (PWA) architecture with service worker caching, standalone mobile display, and native one-tap install for Android and iOS Safari.",
      "Anti-sleep keep-alive heartbeat and mobile Screen Wake Lock API keeping serverless containers awake and active during long transfers.",
      "Parallel 8-worker chunk downloading and 10MB buffer optimizations accelerating media stream retrieval.",
      "Browser TLS impersonation via curl_cffi and device cookie session management to extract restricted media on YouTube, TikTok, and X.",
      "Direct stream piping engine: streams raw media bytes immediately into browser device storage without server-side staging delays.",
      "Anonymous client device isolation: UUID tokens stored in localStorage inject X-Device-Id headers to isolate download queues and media libraries across separate devices without mandatory signups.",
      "Automated device storage pipeline: completed media streams immediately trigger browser-level saving directly to the user's phone or desktop file storage.",
      "Animated curved notched bottom navigation bar with an elevated gliding 3D glass bubble and spring physics inspired by modern mobile Dribbble motion design.",
      "Live download queue controls supporting thread-safe pause, byte-level resume, and clean task cancellation with temp file scrubbing.",
      "In-app URL inspector parsing multi-platform video streams with thumbnail, duration, author, and resolution extraction.",
      "Persistent floating mini-player download banner providing cross-screen pause and cancel control while browsing media libraries.",
      "HTTP 206 byte-range video and audio streaming with suffix and range header support for instant media player scrubbing.",
    ],
    topology: [
      "Client Layer: Mobile-first React 19 interface with Aveniq command bar, sports speedometers, and IndexedDB local vault persistence.",
      "API & Streaming Gateway: FastAPI ASGI server providing Server-Sent Events telemetry, HTTP 206 partial content streaming, and M3U playlists.",
      "Worker Engine: Thread-isolated yt-dlp extraction and download worker with throttled database state transitions.",
      "Persistence Layer: SQLite database storing download queue tasks, media metadata, and device-scoped vault credentials.",
    ],
    protocols: [
      "Server-Sent Events (SSE) for sub-50ms live download speed and progress broadcast",
      "RFC 7233 HTTP 206 Partial Content byte-range streaming",
      "Bearer token & URL token authentication for vault media and external VLC playback",
      "M3U extended playlist streaming protocol with tokenized direct media streams",
      "yt-dlp JSON extraction pipeline with format and audio stream selection",
    ],
    cliSnippet: `// FastAPI background worker dispatch & SSE telemetry stream
@app.post("/api/downloads")
def create_download(req: DownloadRequest):
    task_id = start_download(req)
    return {"task_id": task_id, "status": "queued"}

@app.get("/api/downloads/stream")
async def stream_telemetry():
    async def event_generator():
        async for data in subscribe_telemetry():
            yield {"event": "progress", "data": json.dumps(data)}
    return EventSourceResponse(event_generator())`,
    demoLink: "https://kiinnggss.prod.page/",
    codeLink: "https://github.com/kiinnggss/video-downloader",
  },

  {
    id: "cisco-network-topology",
    title: "CCNA Multi-VLAN & HSRP Defense Lab Topology",
    subtitle: "Multi-VLAN Cisco Packet Tracer lab infrastructure with HSRP high availability and ACL defense",
    category: "Cisco Networking & Lab Security",
    summary:
      "A segmented, fault-tolerant campus network simulated in Cisco Packet Tracer following CCNA 200-301 design standards. Features a Core-Distribution-Access 3-tier hierarchy, inter-VLAN routing via Router-on-a-Stick, HSRP v2 redundancy with tuned 1s/3s timers between dual gateway routers, dynamic NAT overload (PAT) for external WAN connectivity, and extended Access Control Lists guarding internal server subnets.",
    tags: [
      "Cisco Packet Tracer",
      "Cisco IOS CLI",
      "CCNA 200-301",
      "HSRP v2",
      "Inter-VLAN (802.1Q)",
      "NAT / PAT",
      "Extended ACLs",
      "Port Security",
    ],
    metrics: [
      { label: "VLAN Segmentation", value: "100%", detail: "Isolated broadcast domains in lab" },
      { label: "Failover Time", value: "<3.0s", detail: "HSRP v2 tuned timers (1s hello / 3s hold)" },
      { label: "Port Protection", value: "Sticky MAC", detail: "Auto-shutdown upon rogue MAC" },
    ],
    highlights: [
      "Router-on-a-Stick sub-interface routing providing granular traffic inspection between VLAN 10 (Management), VLAN 20 (Engineering), and VLAN 30 (Servers).",
      "HSRP Active/Standby gateway redundancy (priority 110 vs 100, 1s/3s timers) maintaining gateway availability during core router failure.",
      "Dynamic NAT overload (PAT) permitting private workstation subnets to share a single public WAN address.",
      "Switch port security with dynamic sticky MAC address learning, restricting unauthorized rogue access points.",
      "Standard and Extended IPv4 ACLs blocking unauthorized ICMP and protocol access to internal database subnets.",
    ],
    topology: [
      "Access Layer: Cisco Catalyst 2960 switches with 802.1Q trunking and Access VLAN assignment.",
      "Distribution Layer: Core L3 switching and dual Cisco 2911 ISR routers terminating VLAN subinterfaces.",
      "Redundancy Fabric: HSRP Virtual IP 192.168.10.1 acting as default gateway for all departmental subnets.",
      "Edge Boundary: NAT translation pool mapping 10.0.0.0/8 and 192.168.0.0/16 private spaces to WAN serial link.",
    ],
    protocols: [
      "IEEE 802.1Q VLAN Trunking Protocol (VTP) in transparent mode",
      "HSRP (Hot Standby Router Protocol) Version 2 with MD5 authentication and 1s/3s timers",
      "Inside Source NAT Overload (Port Address Translation / PAT)",
      "Extended IP Access Control Lists (ACLs 100-199)",
      "DHCP Relay Agent (ip helper-address) forwarding",
    ],
    cliSnippet: `! Cisco 2911 Core Router Configuration
hostname Core-R1
interface GigabitEthernet0/0.10
 description Management_VLAN10
 encapsulation dot1Q 10
 ip address 192.168.10.2 255.255.255.0
 standby version 2
 standby 10 ip 192.168.10.1
 standby 10 timers 1 3
 standby 10 priority 110
 standby 10 preempt
 standby 10 authentication md5 key-string IsaacSecNet2026
!
interface GigabitEthernet0/0.20
 description Engineering_VLAN20
 encapsulation dot1Q 20
 ip address 192.168.20.2 255.255.255.0
 standby version 2
 standby 20 ip 192.168.20.1
 standby 20 timers 1 3
 standby 20 priority 110
 standby 20 preempt
!
ip access-list extended RESTRICT_SERVER_FARM
 permit tcp 192.168.20.0 0.0.0.255 host 192.168.30.10 eq 443
 permit tcp 192.168.10.0 0.0.0.255 host 192.168.30.10 eq 22
 deny ip any 192.168.30.0 0.0.0.255 log
 permit ip any any`,
    demoLink: "#terminal",
    demoLabel: "Lab Below",
    codeLink: "https://github.com/kiinnggss/ccna-interactive-hub",
  },
  {
    id: "hoffenheim-tech-platforms",
    title: "I Am Fit (iamfit.ng) & Client Web Platforms",
    subtitle: "Production client platform (iamfit.ng), data intake portals, and CMS workflows built at Hoffenheim Tech",
    category: "Full-Stack Web & Systems Integration",
    summary:
      "Production client web delivery during my Web Developer Internship at Hoffenheim Tech, including iamfit.ng alongside internal client portals and administrative web tools. Implemented responsive interfaces, API integrations, form intake pipelines with input sanitization, and technical handover documentation for client maintenance teams.",
    tags: ["Full-stack Web Dev", "React", "Next.js", "Node.js", "REST APIs", "Tailwind CSS", "CMS Pipelines", "PostgreSQL"],
    metrics: [
      { label: "Live Client Site", value: "iamfit.ng", detail: "Shipped during Hoffenheim Tech internship" },
      { label: "Delivery Scope", value: "Full-Stack", detail: "Responsive UI, REST APIs, and form intake" },
      { label: "Handover", value: "Production", detail: "Documented for client maintenance teams" },
    ],
    highlights: [
      "Contributed to building and shipping iamfit.ng as a live production web platform for business users.",
      "Engineered client-facing web portals with dynamic form intake, input sanitization, and automated notification workflows.",
      "Built reusable responsive component layouts with accessible navigation and cross-device styling.",
      "Authored system handover documentation and supported client staff during site rollout.",
    ],
    topology: [
      "Frontend Layer: Responsive React and Next.js web interfaces built for fast mobile and desktop browsing.",
      "API Services: Modular REST endpoints handling form submissions, webhook validation, and client workflows.",
      "Content & Assets: Managed media assets and CMS pipelines configured for non-technical editors.",
      "Handover & Operations: Production deployment checklists and maintenance guides for client teams.",
    ],
    protocols: [
      "HTTPS / TLS 1.3 with automated SSL certificate renewal",
      "RESTful JSON APIs with schema validation and input sanitization",
      "CORS security policies restricting cross-origin requests",
      "Responsive web caching and asset optimization",
    ],
    cliSnippet: `// Next.js API Route Handler with Rate Limiting & Webhook Dispatch
export async function POST(req: Request) {
  const payload = await req.json();
  const sanitized = sanitizePayload(payload);
  const result = await processClientSubmission(sanitized);
  return Response.json({ success: true, refId: result.id });
}`,
    demoLink: "https://iamfit.ng",
    demoLabel: "Live",
  },
  {
    id: "antigravity-mobile",
    title: "Google Antigravity Mobile Controller & Voice Assistant",
    subtitle: "Zero-build PWA, FastAPI streaming supervisor, and Web Speech interface for host agent control",
    category: "Distributed AI Systems & Web Architecture",
    summary:
      "A mobile-first voice controller and streaming supervisor enabling continuous interaction with Google Antigravity on a Linux workstation from a smartphone. Features a zero-build Progressive Web App with real-time Web Speech recognition and synthesized audio feedback, an asynchronous FastAPI backend streaming Server-Sent Events, a resilient subprocess manager with pipe-deadlock mitigation, and automated HTTPS tunneling via Cloudflare Quick Tunnels.",
    tags: [
      "FastAPI",
      "Python 3.12",
      "Server-Sent Events",
      "Asyncio Subprocesses",
      "Web Speech API",
      "PWA",
      "Cloudflare Tunnel",
      "HMAC Auth",
    ],
    metrics: [
      { label: "Stream Latency", value: "<15ms", detail: "SSE chunk delivery to mobile" },
      { label: "Test Coverage", value: "66 Tests", detail: "100% unit and E2E pass rate" },
      { label: "Bundle Size", value: "0 KB", detail: "Zero-build vanilla PWA architecture" },
    ],
    highlights: [
      "Engineered a zero-build vanilla PWA frontend with speech-to-text dictation, synthesized speech responses, and a mobile-friendly responsive layout.",
      "Implemented a slide-up terminal drawer mirroring the CLI Ctrl+O hotkey to monitor tool invocations, shell commands, and stdout live with bounded DOM pruning.",
      "Constructed an asynchronous process supervisor running the agy CLI with stream-json parsing, concurrent stderr background draining to prevent pipe saturation deadlocks, and clean lifecycle termination.",
      "Built a regex-based speech text sanitizer converting code fences, markdown syntax, and bare URLs into natural spoken sentences.",
      "Secured endpoints with constant-time PIN comparison, HMAC SHA-256 session token verification, and sliding-window rate limiting with automated expired client cleanup.",
      "Automated deployment through a unified bash launcher provisioning an instant Cloudflare HTTPS quick tunnel and rendering an ASCII QR code for one-scan camera onboarding.",
    ],
    topology: [
      "Mobile Client: Vanilla PWA with Web Speech API for voice dictation and audio playback.",
      "Edge Gateway: Cloudflare Quick Tunnel forwarding HTTPS traffic to local port 8000.",
      "Server Runtime: FastAPI ASGI server with Server-Sent Events fan-out broadcasting.",
      "Agent Engine: Asynchronous subprocess supervisor managing Google Antigravity CLI processes.",
    ],
    protocols: [
      "Server-Sent Events (SSE) for real-time token streaming and terminal output",
      "Web Speech API (SpeechRecognition and SpeechSynthesis) in browser",
      "HMAC SHA-256 signed session authentication with timestamp skew checks",
      "Asyncio stream-json pipeline with concurrent stderr draining",
    ],
    cliSnippet: `# Launch the complete supervisor, Cloudflare tunnel, and mobile QR code
./run.sh

# Run the automated test suite across all subsystems
.venv/bin/python3 -m pytest -v`,
    demoLink: "https://github.com/kiinnggss/joyboy_sys#running-the-application",
    demoLabel: "Setup Guide",
    codeLink: "https://github.com/kiinnggss/joyboy_sys",
  },
  {
    id: "sabbath-light",
    title: "Sabbath Light: SDA Worship & Study Companion PWA",
    subtitle: "Offline-first React PWA with sampled piano MIDI playback, IndexedDB study notes, Sabbath School, and multi-version Bible",
    category: "Progressive Web App & Digital Publishing",
    summary:
      "A mobile-first, offline-capable Progressive Web App built with React 19, TypeScript, Tailwind CSS v4, and Workbox, combining the 1985 Seventh-day Adventist Hymnal (#1-920) with Salamander Grand Piano MIDI playback, live three-edition Sabbath School quarterlies (Adult, Inverse, Cornerstone Connections), a six-translation Bible reader with bulk offline downloads, and a hybrid IndexedDB study notes system.",
    tags: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Vite PWA",
      "Workbox",
      "IndexedDB",
      "Web Audio API",
      "@tonejs/midi",
    ],
    metrics: [
      { label: "Offline Audio", value: "695 MIDIs", detail: "43 core precached assets + 695 CacheFirst SATB tracks" },
      { label: "Bible Storage", value: "6 Versions", detail: "Full bulk IndexedDB sync + parallel compare" },
      { label: "Study Notes", value: "IndexedDB + JSON", detail: "In-context Bible/SS/Hymn notes + 1-tap jump" },
    ],
    highlights: [
      "Tactile Yoto-inspired hardware UI with a custom 5x7 SVG dot-matrix hymn badge, 11 light/dark themes with live accent overrides, 6 font presets with text scaling inside an Aa menu, and an expanding-pill bottom bar.",
      "Complete 695-hymn SATB MIDI library pre-rendered on-device via a Float32Array linear-interpolated PCM mixer into peak-normalized, soft-limited 16-bit WAV audio over Salamander Grand Piano and FluidR3_GM Church Organ samples, with GM bass stripping, 0.75x-1.25x pitch-preserved playback, and LRU Blob caching.",
      "Hybrid IndexedDB notes system across Bible verses, Sabbath School paragraphs and daily reflections, and Hymns, paired with a searchable My Notes drawer, 1-tap jump-back, and JSON export/import.",
      "Zero-backend offline auto-sync: requests persistent device storage, silently caches the default Bible translation, active 3-edition Sabbath School quarter, and all 695 hymnal MIDI files in background batches, and updates automatically on new quarters.",
      "Unified 1-920 Hymnal search with 1-tap number jumping, Lyrics vs. Story & Author views, Leader/Congregation responsive readings, and six-translation Bible compare with highlights and bookmarks.",
    ],
    topology: [
      "Client Shell: Mobile-first React 19 + Tailwind CSS v4 interface with persistent preferences, theme tokens, and accessible typography presets.",
      "Offline Layer: Workbox Service Worker precaching 43 shell, hymnal, and soundfont sample assets plus CacheFirst runtime caching across all 695 MIDI files and IndexedDB stores for bulk Bible translations, quarterly lessons, and study notes.",
      "Audio Engine: Direct Float32Array PCM mixer decoding on-demand piano and organ samples, stripping GM bass tracks, and rendering peak-normalized WAV Blobs for glitch-free HTMLAudioElement playback.",
      "Content Gateways: Direct CORS integration with Adventech v2 Sabbath School API, Bolls bulk/verse APIs, and HelloAO Free Use Bible API.",
    ],
    protocols: [
      "Workbox Service Worker precaching (43 core assets) and CacheFirst/StaleWhileRevalidate runtime rules for 695 MIDI tracks",
      "Standard MIDI (.mid) parsing via @tonejs/midi into on-device 24 kHz stereo WAV synthesis with 45 Hz high-pass filtering and pitch-preserved HTMLAudioElement playback",
      "IndexedDB object stores (notes, bibleChapters, bibleVersions, sabbathSchoolCache, syncMeta) + Cache Storage MIDI warm-up",
      "RESTful JSON integration across Adventech v2, Bolls Bible, and HelloAO endpoints",
    ],
    cliSnippet: `// Build hymnal data, download soundfonts, fetch & audit 695 SATB MIDIs, and verify
npm run build:hymnal
node scripts/download-soundfonts.mjs
npm run fetch:midis
npx vitest run && npm run build`,
    demoLink: "https://kiinnggss.github.io/sabbath-light/",
    codeLink: "https://github.com/kiinnggss/sabbath-light",
  },
  {
    id: "narc-website",
    title: "Nigerian Action Rangers Corps: Civic Portal & Intake",
    subtitle: "Zero-build GitHub Pages static web portal with gallery lightbox and Google Sheets Apps Script intake",
    category: "Static Web Architecture & Civic Portals",
    summary:
      "A lightweight, zero-backend informational and free recruitment website for the Nigerian Action Rangers Corps hosted entirely on GitHub Pages. Built with semantic HTML5, responsive ceremonial green-and-gold CSS, an accessible keyboard-navigable photo gallery lightbox, client-side Nigerian phone and 36-state + FCT validation, and a drop-in Google Apps Script endpoint that appends submissions directly into Google Sheets with formula-injection neutralization and plain-text phone formatting.",
    tags: [
      "HTML5",
      "CSS3",
      "Vanilla JavaScript",
      "GitHub Pages",
      "GitHub Actions",
      "Google Apps Script",
      "Google Sheets API",
    ],
    metrics: [
      { label: "Hosting Cost", value: "$0 / mo", detail: "Pure GitHub Pages static deployment" },
      { label: "Build Overhead", value: "0 KB", detail: "Zero external JS framework dependencies" },
      { label: "State Coverage", value: "36 + FCT", detail: "Full Nigerian state intake validation" },
    ],
    highlights: [
      "Designed a ceremonial forest-green, gold, and crimson visual system derived directly from the official Nigerian Action Rangers Corps emblem.",
      "Built a responsive photo gallery with a keyboard-accessible lightbox viewer (Escape and arrow navigation) and modular asset replacement.",
      "Engineered a free membership registration form with Nigerian phone validation, 36 states plus FCT Abuja selection, optional next-of-kin grouping, and an in-card confirmation flow.",
      "Authored a standalone Google Apps Script web app endpoint that auto-creates the Registrations sheet header, neutralizes spreadsheet formula injection, and formats phone columns as plain text so leading zeros stay intact.",
      "Automated static asset checks and GitHub Pages publication through GitHub Actions workflows with zero external hosting dependencies.",
    ],
    topology: [
      "Static Edge Delivery: GitHub Pages serving HTML5, CSS3, vanilla JavaScript, and local image assets over HTTPS.",
      "Client Intake Layer: Browser form validation for full name, Nigerian phone numbers, state selection, and optional next-of-kin details.",
      "Serverless Sheet Bridge: Google Apps Script Web App handling POST form payloads with formula sanitization and Lagos timestamps.",
      "Command Register: Shared Google Sheets workbook allowing corps officers to filter and review applicants with no custom admin backend.",
    ],
    protocols: [
      "HTTPS static delivery via GitHub Pages and Actions Pages deployment",
      "Multipart FormData POST dispatch to Google Apps Script Web App",
      "Spreadsheet formula-injection prefix neutralization (=, +, -, @)",
      "Plain-text cell formatting preserving leading-zero Nigerian phone numbers",
    ],
    cliSnippet: `// Google Apps Script intake handler preserving leading-zero phone numbers
sheet.getRange(nextRow, 3).setNumberFormat("@");
sheet.getRange(nextRow, 6).setNumberFormat("@");
sheet.getRange(nextRow, 1, 1, HEADERS.length).setValues([
  [submittedAt, fullName, phone, state, nextOfKinName, nextOfKinPhone],
]);`,
    demoLink: "https://kiinnggss.github.io/narc-website/",
    codeLink: "https://github.com/kiinnggss/narc-website",
  },
];
