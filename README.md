<div align="center">

<img src="icon.svg" width="96" alt="Net Bible logo">

# Net Bible

**Learn computer networking by watching it work.**

An interactive, offline-first networking course in your browser: animated devices and protocols, 20 hands-on device emulators, labs, quizzes and a 50-chapter curriculum from first principles to CCNA, Network+ and beyond.

![No build step](https://img.shields.io/badge/build-none-brightgreen)
![Vanilla JS](https://img.shields.io/badge/vanilla-JavaScript-f7df1e)
![PWA](https://img.shields.io/badge/PWA-installable%20%26%20offline-5a0fc8)
![Dependencies](https://img.shields.io/badge/dependencies-0-blue)

**[▶ Open the live app](https://soorajacontec.github.io/NetBible/)** · [Report an issue](https://github.com/soorajacontec/NetBible/issues)

<img src="docs/screenshots/home.png" alt="Net Bible home page with a rotating internet globe" width="860">

</div>

---

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Getting started](#getting-started)
- [Deploying to GitHub Pages](#deploying-to-github-pages)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Contributing](#contributing)
- [Credits](#credits)
- [Author](#author)
- [License](#license)

## Features

### Learn
| Section | What you get |
|---|---|
| **Curriculum** | 50 chapters in 7 levels (Beginner → Industry & mastery), 726 lessons with progress ticks, links to matching labs, and printable level certificates |
| **Devices** | 23 animated device demos, each with an *Inside* view (circuit board with packet path) and a *Troubleshoot* guide, plus an encyclopedia of 100+ device types |
| **OSI Model** | Live encapsulation, layer explorer, packet header inspector with hex dump (6 frame types), hop-by-hop journey, overhead calculator, "Which layer?" game and a guided layer-by-layer troubleshooter |
| **Topologies** | 17 layouts with live traffic, cut cables or fail devices, resilience analysis (single points of failure), cabling calculator, quiz and a *build your own* designer |
| **Use Cases** | 29 real-world networks (home to hospital, stadium, 5G, power grid) with a hop-by-hop flow player and a network design advisor |
| **Deep Dives** | 20 colourful step-by-step lessons: VLANs, STP, OSPF, BGP, NAT, ACLs, DNS, MPLS, VXLAN/EVPN, multicast, SD-WAN, TLS, IPsec, IPv6, Wi-Fi, HSRP, QoS and more |
| **Threats** | Common attacks, warning signs and defences |

### Visual labs
| Lab | What you get |
|---|---|
| **Protocols Lab** | 23 animated sequence diagrams: TCP, DHCP, DNS, ARP, TLS 1.3, OSPF, BGP, IPsec, 802.1X, WPA 4-way handshake, SIP, QUIC, SNMP… |
| **Packet Journey** | Follow one request from a laptop to a web server |
| **Subnetting & Toolkit** | Subnet calculator, VLSM, IPv6 planner, masks and an ACL rule tester |
| **Cabling Lab** | Wire an RJ45 plug, pinouts, a link spec picker, a fiber loss budget and full cable specifications |
| **Net Terminal & CLI Lab** | Practise `ping`, `traceroute`, `nslookup` and configure a Cisco-style switch task by task |
| **Packet Capture** | Wireshark-style display filters and challenges |
| **Sandbox** | Build a network, address it and ping across it |
| **Emulators** | 20 interactive devices with power, live LEDs, admin UIs or a real CLI, and 125 checked tasks (see below) |

### Practice and reference
Troubleshooting scenarios, an error-message library, a subnet speed drill, topic quizzes, a timed mock exam, spaced-repetition flashcards, a progress page with achievements, a cheat sheet, a 119-term glossary with explanation pop-ups, and a **gallery** of 42 real, credited photographs.

### Device emulators
Home router · managed PoE switch · next-gen firewall · DHCP & DNS server · wireless LAN controller · site-to-site IPsec VPN · load balancer · branch router (SSH CLI) · cloud VPC console · IP PBX · NAS · network monitoring (NMS) · IDS/IPS · secure web gateway · Linux web server (bash) · Windows PC · Cisco core switch (CLI) · CCTV/NVR · Wi-Fi site-survey planner with heatmap · Docker host (shell)

Each one boots, logs to a console, reacts to your configuration in real time and checks your work.

### Everywhere
- **Installable PWA** that works offline once loaded
- Light and dark themes, automatic seasonal themes, and an ambient music player
- Fully responsive, keyboard accessible, and respects *reduced motion*
- Progress is saved in your browser (`localStorage`): no account, no tracking

## Screenshots

| | |
|---|---|
| ![Device emulator: next-gen firewall](docs/screenshots/emulators.png) | ![Deep dive: BGP](docs/screenshots/deepdives.png) |
| **Emulators**: a firewall with live traffic log and tasks | **Deep Dives**: colour-coded, step-by-step BGP lesson |
| ![OSI hop-by-hop journey](docs/screenshots/osi.png) | ![Animated devices](docs/screenshots/devices.png) |
| **OSI Model**: which layers each device opens | **Devices**: animated demo with Inside and Troubleshoot tabs |
| ![Curriculum](docs/screenshots/curriculum.png) | ![Gallery](docs/screenshots/gallery.png) |
| **Curriculum**: 7 levels, 50 chapters, certificates | **Gallery**: real photos with credits |

<p align="center"><img src="docs/screenshots/mobile.png" width="260" alt="Topologies on a phone"><br><em>Works on phones too</em></p>

## Getting started

There is **no build step and no dependencies**. Serve the folder with any static web server:

```bash
git clone https://github.com/soorajacontec/NetBible.git
cd NetBible
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

> Open it through a web server rather than as a `file://` page: the service worker (offline mode and install) only works over `http://localhost` or HTTPS.

Other one-liners that work just as well:

```bash
npx serve .          # Node.js
php -S localhost:8080
```

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Open the repository’s **[Settings → Pages](https://github.com/soorajacontec/NetBible/settings/pages)**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the app is live at **<https://soorajacontec.github.io/NetBible/>**.

All paths are relative, and a `.nojekyll` file is included, so the app works from a sub-path with no configuration. GitHub Pages serves over HTTPS, so the app can be installed and used offline.

> **Updating a deployed version:** offline caching is versioned by the `CACHE` name in `sw.js`. Bump it (for example `netbible-v29` → `netbible-v30`) whenever you change files, so returning visitors pick up the new version.

## Project structure

```text
NetBible/
├── index.html            # App shell, core views, styles and the main script
├── more.js               # Most features: labs, emulators, curriculum UI, deep dives, quizzes…
├── more.css              # Styles for the features in more.js
├── curriculum.js         # Curriculum data: 50 chapters, 726 lessons
├── devart.js             # Animated SVG illustrations of network hardware
├── globe.js              # Rotating home-page globe (Natural Earth land mask)
├── season.js             # Automatic seasonal themes
├── gallery-data.js       # Gallery captions, authors and licences
├── img/gallery/          # 42 openly licensed photographs (see CREDITS.md)
├── sw.js                 # Service worker: offline cache
├── manifest.webmanifest  # PWA manifest
├── icon*.png, icon.svg   # App icons
├── docs/screenshots/     # Images used in this README
├── CREDITS.md            # Third-party photo, map and font credits
└── README.md
```

## How it works

- **Plain HTML, CSS and JavaScript.** No framework, bundler or package manager. Open the files and read them.
- **Animations** are drawn with inline SVG and `<canvas>`: packets are SVG elements moved with `requestAnimationFrame`, and the globe is rendered per pixel from a 720×360 land mask.
- **Emulators** are small state machines. Each device has an `init()` config, a `tick()` that simulates traffic every second, admin pages or a command parser, and `tasks` that check the configuration.
- **Offline**: `sw.js` precaches the app shell and caches everything else on first use.
- **Privacy**: everything runs locally in the browser. The only network requests are for Google Fonts and, when you choose, links you open yourself.

## Contributing

Issues and pull requests are welcome, for example new lessons, emulator scenarios, quiz questions, translations or bug fixes.

1. Fork the repository and create a branch.
2. Make your change and test it in a browser (desktop and phone width, light and dark themes).
3. Bump `CACHE` in `sw.js` if you changed any app file.
4. Open a pull request describing what you changed and why.

When adding photos, use openly licensed images only (CC0, public domain, CC BY or CC BY-SA) and add them to `gallery-data.js` and `CREDITS.md` with the author, licence and source.

## Credits

Gallery photographs are by Wikimedia Commons contributors, and globe map data is from Natural Earth (public domain). See **[CREDITS.md](CREDITS.md)** for the full list of authors and licences.

Net Bible is an educational project. Product names that appear in examples, such as Cisco, Juniper, Netgear and AWS, are trademarks of their respective owners and are used only for illustration. The emulators are simplified teaching simulations, not real firmware.

## Author

Created by **SSK BLUM** · ✉️ [soorajsknairqa@gmail.com](mailto:soorajsknairqa@gmail.com)

## License

No licence has been chosen yet. Until a `LICENSE` file is added, the code is "all rights reserved" by default. The gallery photographs keep their own licences, listed in [CREDITS.md](CREDITS.md).
