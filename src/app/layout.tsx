import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});
import { TenantProvider } from '@/components/common/ThemeProvider';
import { AccessibilityProvider } from '@/components/accessibility/AccessibilityProvider';
import { AccessibilityToolbar } from '@/components/accessibility/AccessibilityToolbar';

export const viewport: Viewport = {
  themeColor: '#002D5A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  title: 'Storne Condomínios — Residencial Damha 1 Araraquara',
  description: 'Informativo Digital e Clube de Vantagens exclusivo para moradores do Residencial Damha 1 Araraquara.',
  manifest: '/api/manifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Damha 1',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${plusJakarta.variable} h-full antialiased`}>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="min-h-full flex flex-col bg-slate-100 text-slate-900 selection:bg-blue-600 selection:text-white">
        <TenantProvider>
          <AccessibilityProvider>
            {children}
            <AccessibilityToolbar />
          </AccessibilityProvider>
        </TenantProvider>
      </body>
    </html>
  );
}
