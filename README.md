
# DevBuddy AI Chatbot

A production-ready AI chatbot application built with Next.js, TypeScript, and Tailwind CSS. It connects to the Google Gemini API to provide a professional coding assistant experience.

## Features

- **Senior Dev Personality**: Configured to act as a helpful senior full-stack developer.
- **Modern UI**: Clean, ChatGPT-inspired interface with dark/light mode support.
- **Persistence**: Chat history is saved locally in `localStorage`.
- **Responsive**: Fully optimized for mobile, tablet, and desktop.
- **Markdown Ready**: Message bubbles are prepared for code snippets and formatted text.
- **Dynamic Input**: Auto-expanding multi-line input with keyboard shortcuts.

## Setup Instructions

1. **Clone the project**
2. **Environment Variables**: Create a `.env` file in the root directory and add your Gemini API Key:
   ```
   API_KEY=your_gemini_api_key_here
   ```
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Model**: Google Gemini 3 Flash Preview
- **Icons**: Lucide (implemented via SVG paths)

## Project Structure

- `components/`: Reusable UI components (Sidebar, ChatArea, etc.)
- `services/`: API integration logic
- `types.ts`: TypeScript definitions
- `App.tsx`: Central state and layout management
