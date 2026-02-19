'use client';

import { ThemeProvider } from 'next-themes';
import Navigation from '@/components/Navigation';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navigation />
          <main className="min-h-screen p-4">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}