import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageTransitionOverlay from "./components/PageTransitionOverlay";

export const metadata = {
  title: "Balaji MK's Portfolio",
  description: "Frontend Developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link
          href="https://fonts.cdnfonts.com/css/satoshi"
          rel="stylesheet"
        />
      </head>
      <body className="flex flex-col items-center min-h-screen antialiased">
        <PageTransitionOverlay />
        <Header />
        <main className="flex-1 flex flex-col items-center  w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
