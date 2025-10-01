# Y-Libs 🚀

A fun single-page application that generates random Y Combinator-style startup taglines by combining trendy buzzwords with everyday industries.

## What is Y-Libs?

Y-Libs is like Mad Libs for startup ideas! It randomly combines cutting-edge technology buzzwords (like "Agentic AI", "Blockchain", "Machine Learning") with ordinary industries and services (like "LEGOs", "Dog Walking", "Coffee Shops") to create hilarious and sometimes surprisingly plausible startup taglines.

Examples:
- **Cursor for LEGOs**
- **Agentic AI for Cleaning**
- **Blockchain for Pizza Delivery**
- **Machine Learning for Dog Walking**

## Features

- 🎰 **Real-time Spinning**: Watch buzzwords and industries randomly cycle through
- 🎨 **Y Combinator Theme**: Beautiful orange color scheme inspired by YC's brand (with lower opacity)
- 🎯 **Random Generation**: Generate unique startup taglines with a single click
- 📱 **Responsive Design**: Works beautifully on desktop and mobile
- ✨ **Modern UI**: Built with shadcn/ui components and Tailwind CSS

## Tech Stack

- **React 19** - UI framework
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Lucide React** - Beautiful icons
- **Create React App** - Build tooling

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ycombinator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser

## Available Scripts

### `npm start`

Runs the app in development mode. The page will reload when you make changes.

### `npm run build`

Builds the app for production to the `build` folder. The build is optimized for best performance.

### `npm test`

Launches the test runner in interactive watch mode.

## How It Works

The app features two main sections:

1. **Technology (Left)**: Displays rapidly cycling tech buzzwords
2. **Industry (Right)**: Shows randomly changing industries and services

Click the "Generate Tagline" button to lock in a random combination and create your YC startup idea!

## Customization

### Adding More Buzzwords

Edit the `buzzWords` array in `src/App.js`:

```javascript
const buzzWords = [
  'Your', 'Custom', 'Buzzwords', 'Here',
  // ... more words
];
```

### Adding More Industries

Edit the `industries` array in `src/App.js`:

```javascript
const industries = [
  'Your', 'Custom', 'Industries', 'Here',
  // ... more industries
];
```

### Changing the Theme

The Y Combinator orange theme is defined in `src/index.css`. You can customize the colors by modifying the CSS variables:

```css
:root {
  --primary: 25 95% 53%; /* YC Orange */
  /* ... other colors */
}
```

## License

This project is not affiliated with Y Combinator.

## Acknowledgments

- Inspired by Y Combinator's mission to fund startups
- Built as a fun exploration of the startup naming conventions
- Logo is the official Y Combinator logo

---

**Note**: This is a parody/fun project and is not affiliated with or endorsed by Y Combinator.
