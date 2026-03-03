import "./globals.css";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/three/CustomCursor";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="text-white">
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}