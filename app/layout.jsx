import "../styles.css";
import { ThemeProvider } from "../components/theme/ThemeProvider";
import { I18nProvider } from "../components/i18n/I18nProvider";

export const metadata = {
  title: "Quaerite!",
  description: "Révise ton catéchisme chaque jour."
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body><I18nProvider><ThemeProvider>{children}</ThemeProvider></I18nProvider></body>
    </html>
  );
}
