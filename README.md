# SabitQadam 👣

> **Smart Scanning. Firm Foundations.**

SabitQadam is Pakistan's first high-fidelity, AI-powered custom orthopedic insole showcase and biomechanical diagnostics platform. The project is designed with a premium, dark biotech "Control Center" aesthetic, utilizing medical cyber-emerald accents to symbolize kinetic precision and physical stability.

---

## 🛠️ Technology Stack

| Layer | Technology | Description |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | High-performance React framework using Turbopack compiler. |
| **Language** | TypeScript | Strong typing for gait analysis and client-state structures. |
| **Styling** | Tailwind CSS v4 | Obsidian Canvas dark mode, atmospheric gradients, and mesh background. |
| **Animations** | Framer Motion | Fluid sliding menus, fade-ups, and laser scan transitions. |
| **Iconography** | Lucide React | High-quality vector symbols for medical and hardware diagnostics. |
| **Primitives** | Radix UI | Accessible slide-over drawer menus and custom components. |

---

## 📂 Project Structure & Navigation Maps

```
src/
├── app/
│   ├── globals.css          ← Obsidian Canvas theme variables & neon-glow keyframes
│   ├── layout.tsx           ← Main layout shell configuring margins and global padding
│   ├── page.tsx             ← Home landing page (Hero, Value Bar, Bento Steps, Pricing grid)
│   ├── about/
│   │   └── page.tsx         ← About Us (Karachi Origin, Biomechanical hardware details, Team block)
│   ├── subscription/
│   │   └── page.tsx         ← Subscription Plans (Solo Stride, Corporate Mobility, Clinic Partner cards)
│   ├── contact/
│   │   └── page.tsx         ← Direct Support (Hours, phone, and secure encrypted intake form)
│   ├── dashboard/
│   │   └── page.tsx         ← Biometric Telemetry Hub (Heatmaps, sliders, cloud sync, calibration)
│   └── favicon.ico
├── components/
│   ├── Navbar.tsx           ← Floating rounded capsule header with active route tracking
│   ├── Footer.tsx           ← Footer with copyright and contact coordinates (Karachi context)
│   ├── BookingModal.tsx     ← Overlapping modal for clinic reservations (real-time validations)
│   └── GlobalChatWidget.tsx ← Floating chatbot bubble (presets, custom typing simulation)
└── lib/
    └── utils.ts             ← Tailwind CSS classes merger (cn)
```

---

## ✨ Features & Interactivity

### 1. Biometric Telemetry Dashboard (`/dashboard`)
*   **2D Heatmap Viewer**: Filter pressure scans by standing pressure vs. walk patterns, and isolate left vs. right feet.
*   **Parameters Editor**: Drag sliders to customize values for Arch Height, Medial Length, Lateral Width, and Pressure Variance.
*   **Sensor Calibration**: Triggers a simulated 3-second animated scanner calibration route.
*   **Database Sync Hook**: Simulates remote synchronization with the biometric server database (`POST /api/biometrics/sync`).

### 2. Global Chatbot Assistant
*   A persistent, floating chat widget loaded on the bottom right of all routes.
*   Supports instant quick-reply presets for scanning steps, Karachi studio location coordinates, and Solo pricing.
*   Simulates realistic server-response typing delay indicators.

### 3. Responsive Intake Forms
*   Both the inline footer form and the dedicated `/contact` support form feature client-side inputs checking.
*   Triggers validation indicators (`border-error`), loading loops, and secure protocol logs (`SABITQADAM PROTOCOL ALPHA-6`).

### 4. Interactive Booking Modal
*   Accessible from all hero and plans call-to-actions (CTAs), capturing user interests and reserving a local Karachi scanning slot.

---

## 🎨 Design System Settings
*   **Colors**: Primary Cyber-Emerald (`#4edea3`), Canvas Background (`#131315`), Outline Variant (`#3c4a42`).
*   **Fonts**: *Geist* for technical headers and clear body text; *Space Mono* for telemetry labels, timestamps, and coordinates.
*   **Glassmorphism**: Backdrop blur configurations (`backdrop-blur-xl bg-surface/40`) and glowing borders (`card-radiant`) on hover.
*   **Radii & Layout**: Soft `4px` constraints (`rounded-lg`) matching Stitch biomechanics specs; global horizontal paddings (`20px` mobile, `40px` desktop) inside a `1440px` outer boundary shell.

---

## 🚀 Getting Started

### Prerequisites
Ensure you have Node.js (v18+) and npm installed.

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to view the app locally.

### 3. Verify Production Build
```bash
npm run build
```
The static compiler will output static routes for `/`, `/about`, `/subscription`, `/contact`, and `/dashboard` with zero errors.
