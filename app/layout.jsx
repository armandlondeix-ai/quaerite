import "../styles.css";

export const metadata = {
  title: "Quaerite!",
  description: "Révise ton catéchisme chaque jour."
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
