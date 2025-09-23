export const metadata = {
  title: "AI Avatar Check",
  description: "Many fake accounts use AI-generated faces. Check an avatar with the detector.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
