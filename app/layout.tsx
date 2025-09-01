import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Drekk",
  description: "Recreation of the zork game.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
