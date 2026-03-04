import "./globals.css";

export const metadata = {
  title: "AI Movie Insight Builder",
  description: "AI powered movie insights",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}