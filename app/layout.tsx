import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import TopBar from "./components/common/Topbar";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import MotionProvider from "./components/common/MotionProvider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "RankPilot | Digital Marketing Agency",
  description:
    "Result-driven digital marketing strategies to grow your business online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full w-full flex-col overflow-x-hidden font-sans">
        <MotionProvider>
          <div className="sticky top-0 z-50 flex w-full flex-col shadow-sm">
            <TopBar />
            <Header />
          </div>
          <main className="flex-grow">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
