export const metadata = {
  title: "SMIERÉ — Clinical Luxury",
  description: "Clinical luxury skincare thoughtfully being developed for reactive skin.",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
