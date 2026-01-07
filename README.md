# Dr. Priyanka Rathee - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS, featuring smooth animations and a clean design inspired by modern academic portfolios.

## Features

- 🎨 Modern, clean design with smooth animations
- 📱 Fully responsive layout
- ⚡ Built with Next.js 14 and TypeScript
- 🎭 Framer Motion animations throughout
- 📚 Publications showcase with filtering
- 📧 Contact form
- 🌙 Smooth scroll navigation

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
priyanka-portfolio/
├── app/
│   ├── layout.tsx       # Root layout with Header and Footer
│   ├── page.tsx         # Main page component
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Publications.tsx # Publications showcase
│   ├── Contact.tsx      # Contact form
│   └── Footer.tsx       # Footer component
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Customization

### Update Personal Information

Edit the following files to update personal information:

- **Hero Section**: `components/Hero.tsx`
- **About Section**: `components/About.tsx`
- **Publications**: `components/Publications.tsx` - Update the `publications` array
- **Contact**: `components/Contact.tsx` - Update email and contact details

### Styling

The project uses Tailwind CSS. Customize colors and styles in:
- `tailwind.config.ts` - Theme configuration
- `app/globals.css` - Global styles

### Animations

Animations are powered by Framer Motion. Customize animation timings and effects in individual component files.

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React** - UI library

## License

This project is private and proprietary.

