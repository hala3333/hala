# Foode's Restaurant - Welcome Page

A React application built with Vite for Foode's Restaurant featuring a beautiful welcome page with user and admin login options.

## Features

- **Modern UI**: Clean and responsive welcome page design
- **Gradient Background**: Attractive gradient background with professional styling
- **Login Options**: Separate buttons for User Login and Admin Login
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Fast Development**: Built with Vite for lightning-fast hot module replacement

## Getting Started

### Prerequisites

- Node.js (version 20.19+ or 22.12+ recommended)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

Create a production build:
```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
src/
├── App.jsx          # Main application component with welcome page
├── App.css          # Custom styles for the welcome page
├── main.jsx         # Application entry point
└── index.css        # Global styles
```

## Technologies Used

- **React 18**: Modern React with hooks
- **Vite**: Next-generation frontend tooling
- **CSS3**: Custom styling with gradients and animations
- **ESLint**: Code linting for better code quality

## Future Enhancements

- User authentication system
- Admin dashboard
- Menu display and ordering system
- Responsive design improvements
- Database integration

## Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull requestte

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
