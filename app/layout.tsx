import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Providers from "./components/providers";

export const metadata = {
  title: "Pizzalicious",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
