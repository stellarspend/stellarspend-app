import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Analytics | StellarSpend',
};

/**
 * Next.js route layout for the `/dashboard/analytics` segment.
 *
 * Applies the analytics page metadata and passes its nested route children
 * through directly without adding extra wrapper markup.
 *
 * @param props - Layout component props.
 * @param props.children - Nested route content rendered within the analytics section.
 * @returns The rendered child nodes for the analytics route.
 */
export default function AnalyticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
