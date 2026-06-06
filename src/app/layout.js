import "./globals.css";

export const metadata = {
  title: "Something I Made for You!",
  description: "A small Valentine surprise made with love, just for you.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="antialiased select-none"
      >
        {children}
      </body>
    </html>
  );
}
