# Dynamic JSON-Based Configuration Renderer

A robust React application that dynamically generates a deeply nested, editable UI directly from a backend JSON configuration object. 

## 🎯 Objective
Internal platforms often rely on backend-provided configurations rather than hardcoded forms. This project solves the problem of rendering, managing, and updating complex, deeply nested JSON structures without relying on a single line of hardcoded JSX for specific fields.

## 🧠 Architecture & Design Philosophy
The solution was built from the ground up using **First Principles Thinking**. Instead of treating this merely as a UI/React problem, the core architecture models the JSON payload as a **Tree Data Structure**. 

* **The Blueprint (Schema Generator):** A pure utility function runs a Depth-First Search (DFS) over the raw configuration to generate a strict, typed schema (identifying branches vs. leaf nodes).
* **The Recursive Engine (UI):** A single React component (`DynamicField`) acts as a recursive visitor, rendering semantic HTML inputs for leaf nodes (strings, booleans, numbers) and grouping containers for branches (nested objects).
* **Immutable State Management:** Form state updates are handled by passing absolute string paths (e.g., `cittaAgent.dataBucket.bucketName`) up the tree. A surgical utility function traverses these paths to update only the specific leaf node, preserving the exact original structure and maintaining React's strict immutability rules without flattening the data.

## ✨ Features
* **Zero Hardcoding:** Completely agnostic to specific keys. Works with any similarly shaped JSON configuration.
* **Recursive Rendering:** Seamlessly handles N-levels of object nesting.
* **Dynamic State Handling:** Real-time updates to deeply nested properties without destroying the surrounding object structure.
* **Clean Separation of Concerns:** Core traversal logic is decoupled from React UI components.

## 🛠️ Tech Stack
* **Frontend Framework:** React.js (Vite)
* **Styling:** Barebones CSS for clear, semantic UX

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/geekysky/CittaTask

2. Navigate to the project directory:
   ```bash
   cd dynamic-config-renderer

3. Install the dependencies:
   ```bash
   npm install

4. To start the development server, run:
   ```bash
   npm run dev

5. Open your browser and visit http://localhost:5173/ (or the port specified by Vite in your terminal) to view the application.
