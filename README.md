<p align="center">
  <img src="assets/banner.jpg" alt="MechLingo Banner" width="100%" />
</p>

<h1 align="center">MechLingo ⚙️</h1>

<p align="center">
  <strong>Master Mechanical Engineering through game-like progression, syllabus intelligence, and real-world mechanism recognition.</strong>
</p>

<p align="center">
  <a href="#-license"><img src="https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge" alt="License" /></a>
  <a href="https://expo.dev"><img src="https://img.shields.io/badge/Expo-v57.0-000000?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" /></a>
  <a href="https://reactnative.dev"><img src="https://img.shields.io/badge/React_Native-v0.86-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React Native" /></a>
  <a href="https://supabase.com"><img src="https://img.shields.io/badge/Supabase-Postgres_&_Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-v6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <img src="https://img.shields.io/badge/build-passing-brightgreen?style=for-the-badge" alt="Build Status" />
</p>

---

## 📑 Table of Contents

- [📌 About The Project](#-about-the-project)
- [📱 Application Preview](#-application-preview)
- [✨ Key Capabilities](#-key-capabilities)
- [🛠️ Tech Stack](#️-tech-stack)
- [🏗️ System Architecture](#️-system-architecture)
- [⚙️ Installation & Setup](#️-installation--setup)
- [🚀 Product Roadmap](#-product-roadmap)
- [📁 Repository Layout](#-repository-layout)
- [🔒 Engineering & Security Principles](#-engineering--security-principles)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 📌 About The Project

**MechLingo** makes Mechanical Engineering practice feel as motivating, visual, and habitual as a language-learning app. Engineering students often move between dense theory, disconnected practice sets, and real machines without a clear feedback loop. MechLingo bridges those gaps by providing small, repeatable lessons, immediate practice, and contextual AI-driven explanations.

- 🎮 **Learn by Progression:** Curated Mechanical Engineering concepts arranged in a clear, gamified path.
- 📚 **Syllabus Personalization:** Upload your course syllabus to receive tailored practice sets aligned with your curriculum.
- 📸 **Snap & Learn:** Point your camera at real-world mechanisms (gears, engines, linkages) to unlock interactive learning modules.
- 🔥 **Habit Loops:** Earn XP, build daily streaks, climb student leagues, and stay motivated with our mascot guide.

> **Note:** The mascot guide is a **Red Metallic Robotic Owl**—featuring red metal plating, black mechanical details, and glowing yellow eyes. The owl guides onboarding, milestones, and achievements.

---

## 📱 Application Preview

<p align="center">
  <img src="assets/demo.gif" alt="MechLingo Mobile App Demo" width="750" />
  <br />
  <em>Interactive practice sessions, syllabus upload, and instant concept breakdown.</em>
</p>

---

## ✨ Key Capabilities

| Capability | Description |
| :--- | :--- |
| **🎓 Academic Onboarding** | Tailored setup for course, branch, and academic year in Mechanical Engineering. |
| **🔁 Core Learning Loop** | Interactive bite-sized questions, concept mastery tracking, XP ledgers, and streaks. |
| **🧠 Syllabus Intelligence** | Private PDF/text upload, parsing, and syllabus-bound personalized practice generation. |
| **📷 Snap & Learn** | Image recognition mapping real-world mechanical components to engineering concepts. |
| **🤖 AI Visual Assets** | Server-synthesized engineering diagrams and visual aids supporting concept explanations. |
| **🏆 Social & Leagues** | Weekly competitive leagues, student leaderboards, posts, and course completion badges. |
| **📜 Verifiable Certificates** | Opaque token verification for completed coursework without exposing user privacy. |

---

## 🛠️ Tech Stack

### **Frontend & Mobile**
- **Framework:** [React Native 0.86](https://reactnative.dev/) with [Expo SDK 57](https://expo.dev/)
- **Routing:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based navigation)
- **Language:** [TypeScript 6.0](https://www.typescriptlang.org/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand) (Client state & local UI sessions)
- **Styling & UI:** Custom professional technical theme (Off-white/Steel surfaces, Red-metal accents, Amber highlights)

### **Backend & AI Gateway**
- **Database & Auth:** [Supabase](https://supabase.com/) (PostgreSQL, Row Level Security, Auth)
- **Storage:** Supabase Storage (Private bucket access for syllabi & uploads)
- **AI Infrastructure:** Supabase Edge Functions (AI Gateway, Prompt Sanitization & JSON Schema Validation)
- **AI Models:** OpenRouter & specialized vision providers (isolated behind server secrets)

---

## 🏗️ System Architecture

All client requests requiring AI generation or data persistence route through authenticated Supabase Edge Functions to ensure secrets and system rules are strictly protected.

```mermaid
flowchart TD
    subgraph Client ["📱 Mobile Client (Expo / React Native)"]
        UI["React Native UI Components"]
        Zustand["Zustand Client Store"]
        Router["Expo Router Navigation"]
    end

    subgraph Backend ["⚡ Supabase Backend Services"]
        Auth["Supabase Auth"]
        DB[(Supabase Postgres DB\n+ Row Level Security)]
        Storage["Supabase Storage\n(Syllabus PDFs & Photos)"]
        EdgeFunc["Supabase Edge Functions\n(AI Gateway & Validation)"]
    end

    subgraph External ["🤖 External AI Infrastructure"]
        OpenRouter["OpenRouter API\n(LLM & Vision Models)"]
    end

    UI --> Router
    UI --> Zustand
    UI -->|Authenticated Requests| Auth
    UI -->|Protected Data Access| DB
    UI -->|Encrypted File Uploads| Storage
    UI -->|AI Operations| EdgeFunc
    EdgeFunc -->|JSON Schema & Quota Enforcement| DB
    EdgeFunc -->|Secure API Request| OpenRouter
    OpenRouter -->|Structured Response| EdgeFunc
```

---

## ⚙️ Installation & Setup

### Prerequisites
- **Node.js**: `v24 LTS` or supported LTS release
- **PackageManager**: `npm`
- **Client Runner**: Expo Go app, iOS Simulator, or Android Emulator
- **Backend Service**: A Supabase project instance

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/jagathsrujan/mechlingo.git
cd mechlingo
npm install
```

### 2. Configure Environment Variables
Copy the template environment file:
```bash
cp .env.example .env
```
Update `.env` with your Supabase credentials:
```env
EXPO_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```
> ⚠️ **Security Notice:** OpenRouter and third-party API keys belong exclusively in Supabase Edge Function secrets and must **never** be exposed in client code.

### 3. Launch Development Server
```bash
npm run start
```
Options for platform targets:
- Press `i` to launch in iOS Simulator
- Press `a` to launch in Android Emulator
- Press `w` to run on Web

---

## 🚀 Product Roadmap

- [x] **Milestone 1 — Identity & Design System:** Auth setup, learner profile onboarding, UI primitives.
- [ ] **Milestone 2 — Curated Learning Loop:** Seeding core curriculum, question evaluation, XP, and streak engine.
- [ ] **Milestone 3 — Syllabus Intelligence:** Syllabus PDF parsing, custom exercise generation, AI provenance tags.
- [ ] **Milestone 4 — Snap & Learn:** Photo capture, mechanism classification, and visual concept breakdowns.
- [ ] **Milestone 5 — Social & Leagues:** Weekly league leaderboards, student posts, moderation, and mascot interventions.
- [ ] **Milestone 6 — Certification & Launch:** Verifiable certificates, accessibility audits, and release candidate.

For details, view the complete [Product Roadmap](PROJECT_ROADMAP.md), [Database Schema](DATABASE_SCHEMA.md), and [AI Architecture](AI_ARCHITECTURE.md).

---

## 📁 Repository Layout

```text
mechlingo/
├── assets/             # Branding assets, mascot graphics & README media
├── scripts/            # Helper scripts & workspace reset utilities
└── src/
    ├── app/            # Expo Router routes & layout definitions
    ├── components/     # Reusable presentation components
    ├── constants/      # Design tokens, colors, & layout constants
    ├── features/       # Feature domains (onboarding, learning, social)
    ├── hooks/          # Custom React hooks
    ├── services/       # Supabase API clients & edge gateways
    ├── stores/         # Zustand state stores
    └── types/          # TypeScript domain definitions
```

---

## 🔒 Engineering & Security Principles

1. **Curriculum Integrity:** Reviewed Mechanical Engineering content remains the primary source of truth; AI strictly supplements coursework.
2. **Data Privacy:** User-uploaded syllabi and camera images remain private by default, encrypted, and user-deletable.
3. **Structured Validation:** AI responses are strictly validated via JSON schemas before rendering to prevent hallucinations.
4. **Server Boundary Security:** All model API keys, prompt enforcement, and security policies are isolated inside Supabase Edge Functions.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.
