# GitHub Rewind 2024

A stunning web experience combining GitHub's year-in-review concept with a New Year countdown, powered by Three.js animations and GSAP.

## Features

- **Interactive 3D Background**: Beautiful particle system animated with Three.js
- **GitHub-Style Stats**: Visualize your year in code with animated statistics
  - Total commits
  - Repositories contributed to
  - Programming languages breakdown
  - Longest coding streak
- **New Year Countdown**: Live countdown timer to 2025
- **Smooth Animations**: GSAP-powered transitions between sections
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Navigation**: Scroll, arrow keys, or navigation dots to explore sections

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

## Customization

Edit the `GITHUB_STATS` object in `main.js` to customize your stats:

```javascript
const GITHUB_STATS = {
    commits: 1247,
    repos: 23,
    streak: 42,
    languages: [
        { name: 'JavaScript', percentage: 45, color: '#f1e05a' },
        // Add your languages here
    ]
};
```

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
