import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import FavoritesProvider from "@/context/FavoritesContext";
import ThemeProvider from "@/context/ThemeContext";
export const metadata = {
  title: "RecipeHub | Find your next meal",
  description: "Explore recipes, search by ingredient and save your favorites.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <FavoritesProvider>
            <Navbar />
            <main>
              <Container>{children}</Container>
            </main>
            <Footer />
          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
