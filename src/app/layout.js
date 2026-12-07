import Header from "@/components/Header/header";
import Footer from "@/components/Footer/footer";
import "./globals.css";
import "@/components/Not-found/not-found.css";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
});
export const metadata = {
  title: "HR Platform",
  description: "İş və karyera platforması",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az">
      <body className={jakarta.className}>
        <Header />

         {children}

         <Footer />
        </body>
    </html>
  );
}
