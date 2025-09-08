# MUARS AI - Multi-Agent Unified Reasoning System

A professional AI-powered multi-agent interface built on Devika's foundation with enhanced enterprise features and MUARS branding.

![MUARS AI Interface](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Features

### **Professional MUARS Branding**
- Modern blue color scheme (#1e40af) with professional styling
- Inter typography for clean, readable interface
- Glass effects and gradients for modern UI feel
- Custom scrollbars and animations

### **Enhanced Agent System**
- **Real-time monitoring** of 12 AI agents with progress tracking
- **AgentStatus component** showing live agent states and performance
- **Task management** with priority system and progress tracking
- **AI Assistant** with quick actions and capability overview

### **Original Devika Functionality**
- Multi-agent AI system with 12 specialized agents
- Browser automation and web interaction
- Code editor with Monaco integration
- Terminal interface for command execution
- Project management and file organization
- Real-time chat with WebSocket communication

### **Enterprise Features**
- SSR-compatible for production deployment
- Responsive design for all devices
- Professional task logging and monitoring
- Enhanced user experience with intuitive controls

## 🛠️ Technology Stack

- **Frontend**: SvelteKit + TypeScript
- **Styling**: TailwindCSS V4 + Custom MUARS theme
- **Components**: Shadcn/ui + Custom components
- **Editor**: Monaco Editor
- **Terminal**: xterm.js
- **Build**: Vite + Bun package manager
- **Backend Ready**: Compatible with Devika's Python backend

## 📦 Quick Start

### **Prerequisites**
- Node.js 18+ or Bun
- Git

### **Installation**
```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/muars-devika-ui.git
cd muars-devika-ui

# Install dependencies
bun install
# or npm install

# Start development server
bun run dev
# or npm run dev

# Access at http://localhost:5173
```

### **Production Build**
```bash
# Build for production
bun run build
# or npm run build

# Preview production build
bun run preview
# or npm run preview
```

## 🚀 Deployment

### **Vercel (Recommended)**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### **Netlify**
```bash
# Build the project
npm run build

# Upload the 'build' folder to netlify.com
```

### **Custom Server**
```bash
# Build and run with Node.js
npm run build
npm run preview -- --host 0.0.0.0 --port 3001
```

## 🔧 Configuration

### **Environment Variables**
Create a `.env` file in the root directory:
```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:1337
VITE_WEBSOCKET_URL=ws://localhost:1337

# MUARS Configuration
VITE_APP_NAME="MUARS AI"
VITE_APP_VERSION="1.0.0"
```

### **Backend Integration**
To connect with Devika's backend:
1. Start Devika's Python backend on port 1337
2. Update API endpoints in `src/lib/api.js`
3. Configure WebSocket connections in `src/lib/sockets.js`

## 🎨 Customization

### **MUARS Color Theme**
The MUARS color system is defined in `src/app.pcss`:
```css
:root {
  --muars-primary: #1e40af;        /* Main MUARS Blue */
  --muars-secondary: #3b82f6;      /* Secondary Blue */
  --muars-dark: #0f172a;           /* Dark Background */
  --muars-accent: #60a5fa;         /* Accent Blue */
}
```

### **Component Structure**
```
src/lib/components/
├── AgentStatus.svelte      # 12-agent monitoring
├── TaskLog.svelte          # Task management
├── AIAssistant.svelte      # AI companion
├── BrowserWidget.svelte    # Web browser interface
├── EditorWidget.svelte     # Code editor
├── TerminalWidget.svelte   # Terminal interface
└── ui/                     # Base UI components
```

## 📚 Documentation

### **Key Components**

#### **AgentStatus**
Displays real-time status of all 12 AI agents:
- Planner, Coder, Researcher, Browser, Runner
- Reporter, Decision, Formatter, Feature, Patcher
- Action, Answer

#### **TaskLog**
Professional task management with:
- Priority levels (High/Medium/Low)
- Agent assignment tracking
- Progress monitoring
- Task filtering and export

#### **AIAssistant**
Enhanced AI companion featuring:
- Quick action suggestions
- System capability overview
- Recent activity logging
- Professional interaction design

## 🔌 API Integration

### **Backend Requirements**
Compatible with Devika's backend API:
- Python backend on port 1337
- WebSocket support for real-time updates
- RESTful API for agent management
- File system access for project management

### **API Endpoints**
```javascript
// Main API endpoints
GET  /api/agents           // List all agents
POST /api/agents/{id}/task // Assign task to agent
GET  /api/projects         // List projects
POST /api/projects         // Create project
WebSocket /ws              // Real-time updates
```

## 🧪 Development

### **Development Scripts**
```bash
bun run dev         # Start development server
bun run build       # Build for production
bun run preview     # Preview production build
bun run lint        # Run linting
```

### **Project Structure**
```
muars-devika-ui/
├── src/
│   ├── routes/                # SvelteKit routes
│   ├── lib/
│   │   ├── components/        # UI components
│   │   ├── api.js            # API client
│   │   ├── store.js          # State management
│   │   └── sockets.js        # WebSocket client
│   ├── app.html              # HTML template
│   └── app.pcss              # Global styles
├── static/                   # Static assets
├── package.json              # Dependencies
├── tailwind.config.js        # Tailwind configuration
└── vite.config.js           # Vite configuration
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built on [Devika](https://github.com/stitionai/devika) - AI Software Engineer
- Enhanced with MUARS professional branding and enterprise features
- Uses [SvelteKit](https://kit.svelte.dev/) for the frontend framework
- Styled with [TailwindCSS](https://tailwindcss.com/) and custom components

## 📞 Support

For support and questions:
- Create an issue in this repository
- Check the documentation above
- Review the deployment guides

---

**MUARS AI - Multi-Agent Unified Reasoning System**  
*Professional AI-powered interface for enterprise task automation*