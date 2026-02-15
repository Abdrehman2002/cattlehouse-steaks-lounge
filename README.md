# Retail AI Voice Assistant

A beautiful, single-page web application that connects you to an AI voice assistant using Retell AI's API and WebRTC technology.

## Features

- **Direct Voice Calls**: Click-to-call interface with real-time WebRTC connection
- **Modern UI**: Attractive gradient design with smooth animations
- **Pure Frontend**: No backend required - connects directly to Retell API
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Status**: Visual feedback for connecting and active call states

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Retell AI SDK** for voice integration
- **Lucide React** for beautiful icons
- **WebRTC** for voice communication

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Retell AI account with API key and agent ID

### Installation

1. Navigate to the project directory:
```bash
cd retail-ai
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```
VITE_RETELL_API_KEY=your_retell_api_key_here
```

4. Update the agent ID in `src/App.tsx`:
```typescript
<VoiceCallButton agentId="your_agent_id_here" />
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
retail-ai/
├── src/
│   ├── App.tsx              # Main application component
│   ├── App.css              # Application styles
│   ├── VoiceCallButton.tsx  # Voice call button component
│   ├── retell.ts            # Retell API integration
│   ├── index.css            # Global styles
│   └── main.tsx             # Application entry point
├── .env                      # Environment variables
├── package.json
└── vite.config.ts
```

## How It Works

1. User clicks the "Start Voice Call" button
2. Application calls Retell AI's API to create a web call
3. Retell SDK establishes a WebRTC connection
4. User can speak naturally with the AI assistant
5. Call can be ended at any time by clicking "End Call"

## Configuration

### Environment Variables

- `VITE_RETELL_API_KEY`: Your Retell AI API key (required)

### Customization

- Update agent ID in [App.tsx](src/App.tsx) to use your specific AI agent
- Modify colors and gradients in [App.css](src/App.css)
- Customize feature cards and messaging in [App.tsx](src/App.tsx)

## Security Notes

- API key is exposed in the frontend (suitable for development/demos)
- For production, consider implementing a backend proxy to secure your API key
- Never commit `.env` files to version control

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser with WebRTC support

## License

This project is created for demonstration purposes.

## Support

For Retell AI support and documentation, visit [Retell AI Documentation](https://docs.retellai.com/)
