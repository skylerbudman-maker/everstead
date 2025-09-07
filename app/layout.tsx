export const metadata = {
  title: "Everstead Starter",
  description: "Minimal Next.js + Prisma starter for Vercel",
};

import "../styles/globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
