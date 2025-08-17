# WideOrbit 3D - Advertising Management Solutions

This is a Next.js project bootstrapped with `create-next-app`. It showcases a modern, responsive landing page for an advertising management solutions provider, featuring a hyper-realistic 3D aesthetic.

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router pages and layouts
│   │   ├── globals.css      # Global styles and theme variables
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main landing page
│   ├── components/
│   │   ├── layout/          # Layout components (Header, Footer)
│   │   ├── sections/        # Page sections (Hero, About, etc.)
│   │   └── ui/              # Reusable UI components from ShadCN
│   ├── hooks/               # Custom React hooks
│   └── lib/                 # Utility functions
├── next.config.ts           # Next.js configuration
├── package.json             # Project dependencies and scripts
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (v15) with App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or later)
- [npm](https://www.npmjs.com/) (or your preferred package manager like yarn or pnpm)

### Installation

1.  **Clone the repository** (or download the source code).
2.  **Navigate to the project directory**:
    ```bash
    cd your-project-directory
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Building for Production

To create a production-ready build, run:

```bash
npm run build
```

This will generate an optimized build in the `.next` directory. To run the production server locally, use:

```bash
npm run start
```

## Key Features & Customization

- **Theming**: Colors, fonts, and other design tokens are defined in `src/app/globals.css` using CSS variables. You can easily customize the look and feel by modifying these variables.
- **Components**: Reusable UI components are sourced from ShadCN and located in `src/components/ui`. You can add new components or modify existing ones to fit your needs.
- **Responsiveness**: The application is designed to be fully responsive, with mobile-specific layouts handled by the `useIsMobile` hook and responsive Tailwind CSS classes.
- **3D Effects**: The hyper-realistic 3D aesthetic is achieved through custom CSS classes in `src/app/globals.css`, such as `hyper-realistic-shadow` and `transform-3d`. These can be applied to any component to create depth and immersion.
