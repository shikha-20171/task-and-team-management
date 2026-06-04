import type { Metadata } from 'next';
import ThemeProvider from '@/components/theme/ThemeProvider';
import ThemeToggle from '@/components/theme/ThemeToggle';
import StoreProvider from '@/store/provider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Team Management Dashboard',
  description: 'Task, team, and project progress dashboard.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <ThemeProvider>
            <ThemeToggle />
            {children}
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
