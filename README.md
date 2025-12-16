# Standalone Form App

A standalone React application featuring a customer information form built with Material-UI.

## Features

- Customer information form with validation
- Responsive design using Material-UI Grid
- Form fields for:
  - Full name
  - Email address
  - Phone number
  - Country selection
  - State and City
  - Street address (line 1 and 2)
  - Email verification toggle
  - Discounted prices toggle

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3001`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
standalone-form-app/
├── src/
│   ├── Form.jsx      # Main form component
│   └── main.jsx      # Application entry point
├── index.html         # HTML template
├── vite.config.js     # Vite configuration
└── package.json       # Dependencies and scripts
```

## Technologies

- React 19
- Material-UI (MUI) v7
- Vite
- Emotion (for styling)

