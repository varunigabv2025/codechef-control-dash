# 🏆 CodeChef Control Dashboard

A modern Contest Operations Dashboard built for CodeChef administrators to monitor and manage programming contests efficiently.

The dashboard provides organizers with real-time contest monitoring, participant management, analytics, operations controls, audit logging, and configurable settings through a clean and responsive interface.

---

# 🚀 Project Setup Instructions

## Prerequisites

- Node.js (v18 or above)
- npm

## Installation

Clone the repository

```bash
git clone https://github.com/varunigabv2025/codechef-control-dash.git
```

Move into the project

```bash
cd codechef-control-dash
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Open

```
http://localhost:8080
```

Build for production

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

# 💻 Tech Stack Used

### Frontend

- React
- TypeScript
- Vite

### Routing

- TanStack Router

### UI

- Tailwind CSS
- shadcn/ui

### Icons

- Lucide React

### State Management

- React Context API
- React Hooks (useState, useContext)

### Notifications

- Sonner Toast

### Deployment

- Vercel

---

# 📁 Folder Structure Explanation

```
src
│
├── components
│   ├── ui
│   ├── app-sidebar
│   ├── top-navbar
│   ├── command-palette
│   └── ...
│
├── routes
│   ├── overview
│   ├── contests
│   ├── participants
│   ├── submissions
│   ├── analytics
│   ├── operations
│   ├── audit-log
│   ├── profile
│   └── settings
│
├── lib
│   ├── contest-store
│   ├── theme-provider
│   └── utils
│
├── styles.css
│
└── main.tsx
```

### Folder Description

**components/**

Contains reusable UI components such as Navbar, Sidebar, Dialogs, Cards, Buttons, Tables, Charts, etc.

**routes/**

Contains individual dashboard pages.

**lib/**

Stores global state, utilities and theme management.

---

# 🔄 State Management Approach

The project uses **React Context API** combined with **React Hooks**.

### Global State

Contest data, leaderboard freeze state, active contest and shared settings are managed using a custom Context Provider (`ContestProvider`).

Example:

- Active Contest
- Freeze Leaderboard
- Contest Statistics
- System Health

### Local State

Component-specific interactions are handled using `useState`.

Examples include:

- Profile editing
- Settings page
- Notification toggles
- Dialog visibility
- Keyboard shortcuts dialog

This approach keeps the application lightweight without introducing additional state management libraries.

---

# 🌊 Data Flow Explanation

The application currently uses mock contest data to simulate an administrative dashboard.

Flow:

```
ContestProvider
       │
       ▼
Global Context
       │
       ▼
Pages & Components
       │
       ▼
UI Updates
```

Example:

User toggles **Freeze Leaderboard**

↓

Global Context updates

↓

Operations Page updates

↓

Settings Page reflects new state

↓

Leaderboard status changes throughout the dashboard

This centralized state management ensures consistency across multiple pages.

---

# 📌 Assumptions Made

- Authentication is assumed.
- User roles are pre-authorized as Contest Administrator.
- Contest data is mocked for demonstration purposes.
- Real backend APIs are not integrated.
- Notifications are simulated.
- Analytics charts use sample data.
- Profile changes are stored locally during runtime.
- Command Palette is intended for quick navigation across dashboard pages.

---

# ✨ Features

- Responsive Dashboard
- Contest Monitoring
- Participants Management
- Problems Overview
- Submission Monitoring
- Analytics Dashboard
- Operations Center
- Audit Logs
- Profile Management
- Settings Page
- Notification Center
- Dark Theme
- Command Palette (Ctrl + K)
- Keyboard Shortcuts
- Modern Responsive UI

---

# 📸 Screenshots

<img width="1896" height="967" alt="image" src="https://github.com/user-attachments/assets/928c7397-a783-4f95-8660-3e403ffae7e3" />
<img width="1892" height="966" alt="image" src="https://github.com/user-attachments/assets/d139237f-3553-49c5-89b2-9532e06e7fbf" />
<img width="1896" height="972" alt="image" src="https://github.com/user-attachments/assets/b962533e-6483-4025-b8f6-c4cd3e69065b" />
<img width="1897" height="972" alt="image" src="https://github.com/user-attachments/assets/a27a077c-5b1f-4198-a8d8-7f4e3c43e435" />
<img width="1901" height="971" alt="image" src="https://github.com/user-attachments/assets/745f25ea-6b91-4df6-b4ee-c3286ac578c6" />
<img width="1900" height="968" alt="image" src="https://github.com/user-attachments/assets/a7c2dff0-9ff0-48db-8aa1-1dd3cb04325f" />
<img width="1895" height="968" alt="image" src="https://github.com/user-attachments/assets/4ed389a1-1a11-460a-82e0-eb5d80460040" />
<img width="1898" height="971" alt="image" src="https://github.com/user-attachments/assets/66ade050-6f34-4b4d-bd31-ab18dfa0d799" />
<img width="1901" height="962" alt="image" src="https://github.com/user-attachments/assets/72c1c448-d149-443a-98be-15a2e9f7436e" />
<img width="1898" height="971" alt="image" src="https://github.com/user-attachments/assets/7f39dcc3-0fe2-405b-afa7-f6aa4bc13388" />
<img width="1900" height="971" alt="image" src="https://github.com/user-attachments/assets/47af7f79-527f-49bd-8c90-6d107d80330c" />
<img width="1897" height="967" alt="image" src="https://github.com/user-attachments/assets/5a34ce5e-f457-4755-a9c6-57551ed70bc2" />
<img width="1896" height="971" alt="image" src="https://github.com/user-attachments/assets/23da8405-38bb-4284-b8aa-7e057ceaad44" />
<img width="1918" height="971" alt="image" src="https://github.com/user-attachments/assets/df6f6607-dc5b-45c7-a6e8-510bc008cc75" />
<img width="1895" height="972" alt="image" src="https://github.com/user-attachments/assets/4a4d5042-2c80-4fd0-a985-ebf755503818" />
<img width="1913" height="970" alt="image" src="https://github.com/user-attachments/assets/c14ecbe8-fae1-4921-8d3a-04115b018105" />
<img width="1896" height="971" alt="image" src="https://github.com/user-attachments/assets/e69f3d9a-0b0e-4b34-9db0-a6449a5505e9" />
<img width="1896" height="965" alt="image" src="https://github.com/user-attachments/assets/8a192f62-e317-4183-a490-1d16d925cd5d" />
<img width="1405" height="923" alt="image" src="https://github.com/user-attachments/assets/02d2e5bf-a128-41cc-8544-9d1e7c6432f2" />
<img width="1898" height="967" alt="image" src="https://github.com/user-attachments/assets/2d36ae1a-d1d8-449e-bed2-53c938eb8325" />






















---

# 🌐 Deployment Link

**Live Demo**

https://codechef-control-dash.vercel.app/

---

# 👩‍💻 Developed By

**Varuniga B V**

B.Tech Computer Science Engineering (AI & ML)

VIT Chennai

GitHub

https://github.com/varunigabv2025
