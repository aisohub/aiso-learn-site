import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'AISO Learn — From AI-curious to AI-capable.',
    template: '%s · AISO Learn',
  },
  description:
    'Role-specific AI training for EU teams. Audit-ready for the AI Act. Delivered in weeks, not quarters.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://staging.aiso-learn.com'
  ),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // next-intl: the locale-aware layout at [locale]/layout.tsx sets <html lang>.
  // This root layout only exists to satisfy the App Router contract.
  return children;
}
