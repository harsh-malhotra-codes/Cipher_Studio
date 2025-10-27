import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ProjectProvider } from '../context/ProjectContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CipherStudio',
  description: 'A browser-based React IDE',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ProjectProvider>{children}</ProjectProvider>
      </body>
    </html>
  );
}
