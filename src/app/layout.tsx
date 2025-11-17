// src/app/layout.tsx

import "./globals.css";

export const metadata = {
  title: "Rakeez",
  description: "Rakeez website in Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
