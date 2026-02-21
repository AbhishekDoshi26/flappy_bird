import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sky Tap - AI Powered Flight',
  description: 'Navigate through dynamic obstacles in this AI-powered tap-to-fly game.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/30" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
