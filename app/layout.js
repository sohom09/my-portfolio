import "./globals.css";

export const metadata = {
  title: "Sohom Chakraborty | MCA Student & Web Developer",
  description:
    "Personal portfolio of Sohom Chakraborty — MCA student at Christ University, Cybersecurity enthusiast, and Full-Stack Web Developer.",
  keywords: ["Sohom Chakraborty", "Portfolio", "MCA", "Web Developer", "Cybersecurity", "React", "Next.js"],
};

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

