import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Infurnish - Modern Furniture Store',
  description: 'Discover high-quality, sustainable furniture for every room in your home',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
