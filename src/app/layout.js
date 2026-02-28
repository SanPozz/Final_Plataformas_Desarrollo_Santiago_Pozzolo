import { Roboto } from "next/font/google";
import "./globals.css";
import { CategoryProvider } from "./context/CategoryContext";
import { AuthProvider } from "./context/AuthContext";

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const metadata = {
  title: "Final Plataformas de Desarrollo",
  description: "TODO LIST desarrollado por Santiago Pozzolo para el final de la materia Plataformas de Desarrollo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${roboto.className} bg-[#E8F1F2]`}>
        <AuthProvider>
          <CategoryProvider>
            {children}
          </CategoryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
