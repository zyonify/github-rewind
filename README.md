# GitHub Rewind 2024

A stunning web experience combining GitHub's year-in-review concept with a New Year countdown, powered by Three.js animations and GSAP.

## 🚀 Quick Start - Make It Yours

Want to deploy this with your own GitHub stats? Just edit **one line** in `main.js`:

```javascript
// Line 7 in main.js
const DEFAULT_USERNAME = 'zyonify';  // 👈 Change this to your GitHub username
```

That's it! The app will automatically fetch and display your stats when loaded.

**Optional**: Add a personal access token on line 8 for more accurate stats and higher rate limits.

**Note**: If your 2024 GitHub activity is minimal or empty, the app will display demo data to showcase the visualization. This makes it perfect as a portfolio piece even if you're just starting out!

## Features

- **Real GitHub Stats Integration**: Automatically fetches your GitHub statistics
  - Total commits for the year
  - Repositories contributed to
  - Top programming languages with percentages
  - Coding streak estimation
  - Optional personal access token for more accurate data
- **Interactive 3D Background**: Beautiful particle system animated with Three.js
- **Autoplay Mode**: "Watch My Rewind" button for automatic progression through sections
  - Auto-loops back to the beginning
  - Can be paused/resumed with control button
  - Stops on manual navigation
- **New Year Countdown**: Live countdown timer to 2025
- **Smart Controls**:
  - Skip to countdown button
  - Toggle autoplay on/off
  - Navigation dots for quick section jumping
- **Smooth Animations**: GSAP-powered transitions between sections
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Multiple Navigation Options**: Scroll wheel, arrow keys, dots, or control buttons

## Tech Stack

- **Three.js**: 3D graphics and particle system
- **GSAP**: Smooth animations and transitions
- **Vite**: Fast build tool and development server
- **Vanilla JavaScript**: No framework overhead, pure performance

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd github-rewind
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Usage

The app automatically loads with the configured GitHub username. When you open it:

1. Stats are fetched automatically from GitHub
2. Choose "Start Your Journey" to manually navigate, or "Watch My Rewind" for autoplay mode

### Adding a Personal Access Token (Optional)

For more accurate statistics and higher rate limits, add a token in `main.js` line 8:

```javascript
const DEFAULT_TOKEN = 'your_token_here';
```

To create a token:
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate a new token with `public_repo` scope
3. Add it to the code above

**Note**: The token is only used in your browser and is never sent anywhere except to GitHub's API.

### Controls

- **Scroll wheel** or **Arrow keys**: Navigate between sections
- **Navigation dots** (right side): Jump to any section
- **Skip button** (bottom right, ⏭️): Jump directly to countdown
- **Autoplay button** (bottom right, ▶️/⏸️): Toggle autoplay mode
- Manual navigation automatically pauses autoplay

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

MIT License - feel free to use this project for personal or commercial purposes.
