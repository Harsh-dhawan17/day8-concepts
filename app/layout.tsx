import "./globals.css";

export const metadata = {
  title: "Next.js Routing Demo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ padding: 40, fontFamily: "sans-serif" }}>
        <h2>Next.js Routing Demo</h2>
        <hr />
        {children}
      </body>
    </html>
  );
}
