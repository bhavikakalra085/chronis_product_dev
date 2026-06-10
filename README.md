# Chronis: AI Behavioral Intelligence Platform

**Chronis** is a premium, high-trust behavioral intelligence dashboard designed to transform raw biometric and daily activity data into actionable, evidence-backed insights. Built with a focus on transparency, explainability, and data sovereignty.

## 🚀 Product Overview
Chronis specifically addresses the "black box" problem in AI-driven behavioral coaching. Unlike generic trackers, Chronis treats behavioral predictions as **probabilistic**, exposing confidence scores, identifying context gaps, and providing the "why" behind every insight.

## ✨ Core Features
- **Insight Explorer**: Probabilistic behavioral cards with "Why We Think This" sections, direct metric evidence, and explicit uncertainty indicators.
- **Evolutionary Narrative**: A storytelling-based timeline that tracks behavioral shifts over months rather than just daily activities.
- **Data Confidence Dashboard**: Real-time reliability monitoring of source data (Sleep, Productivity, Mood, Social).
- **Recent Behavioral Shifts**: Dynamic tracking of delta changes in user behavior (e.g., focus adherence trends).
- **Privacy-First Profile**: Technical controls for on-device processing, rolling data retention, and behavioral report exports.

## 🛠 Tech Stack
- **Frontend**: React 19 (Vite)
- **Styling**: Vanilla CSS (Modern CSS Variables & Design Tokens)
- **Animations**: Framer Motion (Layout transitions & UI micro-interactions)
- **Icons**: Lucide React
- **Architecture**: Component-driven, responsive, mobile-first design

## 🧠 UX Decisions & Product Thinking
1. **Probabilistic UI**: Every insight includes a confidence score. This communicates to the user that behavioral predictions are patterns, not absolute truths, building long-term trust.
2. **Evidence Exposure**: By showing "Supporting Evidence" (e.g., "Screen Usage Patterns: 31 days"), we move from "Trust the AI" to "Verify the AI." 
3. **Transparency over Density**: We prioritize interpretability over maximum information density. Expanded states allow for deep-dives without overwhelming the initial view.
4. **Storytelling vs. Logging**: The Narrative Timeline uses a storytelling format to help users understand the *evolution* of their behavior rather than just a list of events.

## ⚖️ Tradeoffs
- **Information Depth vs. Cognitive Load**: We chose an expandable card system to keep the UI clean while still providing the level of detail required for a high-performance behavioral engine.
- **Local-Fixed Mock Data**: For this assessment, data is mocked to demonstrate UI/UX logic. A production version would integrate with Oura, Apple Health, and Screen Time APIs directly.

## 🔮 Future Roadmap: Behavior Forecasting
Planned feature to predict likely future behavioral patterns (e.g., "76% probability of burnout onset in 14 days") based on accumulated historical variance and stress indicators.

---

## 💻 Installation

1. **Clone the project**
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Start the development server**
   ```bash
   npm run dev
   ```

---

*Developed as a Product & App Engineer Technical Assessment.*
