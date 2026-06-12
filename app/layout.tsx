import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jaeger Resto - POS",
  description: "Premium Restaurant Point of Sale Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} bg-[#1F1D2B] text-[#E0E6E9] antialiased h-full w-full overflow-hidden`}>
        
        {/* We removed the static <Sidebar /> from here */}
        {/* Children now handle the unified sidebar configuration internally */}
        <div className="w-full h-full flex flex-col flex-1">
          {children}
        </div>
        
      </body>
    </html>
  );
}