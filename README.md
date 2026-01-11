# Caller UI

A modern, responsive web application built with Next.js 14, TypeScript, Tailwind CSS, and Mantine UI.

## Features

- 🏠 Beautiful home page with hero section and features
- 📧 Contact form with validation using React Hook Form and Zod
- 🎨 Styled with Tailwind CSS and Mantine components
- ⚡ Built with Next.js 14 App Router
- 📱 Fully responsive design
- 🔒 Type-safe with TypeScript

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server with auto-formatting and linting
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run typecheck` - Check TypeScript types
- `npm run format:write` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
Caller-ui/
├── src/
│   ├── app/
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── CallToAction.tsx
│   │   ├── ContactForm.tsx
│   │   ├── Features.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   └── Navbar.tsx
│   └── lib/
│       └── schemas/
│           └── contactSchema.ts
├── public/
├── .eslintrc.json
├── .gitignore
├── .prettierrc
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Technologies Used

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS, Mantine UI
- **Form Management:** React Hook Form
- **Validation:** Zod
- **Icons:** Phosphor Icons
- **Notifications:** React Toastify, Mantine Notifications

## Pages

- **Home (`/`)**: Landing page with hero section, features, and call-to-action
- **Contact (`/contact`)**: Contact form with validation

## License

This project is private and proprietary.
