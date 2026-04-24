import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Fintech Dashboard",
  description: "Painel financeiro",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <nav className="menu">
          <Link href="/dashboard-atual">Atual</Link>
          <Link href="/dashboard-futuro">Futuro</Link>
        </nav>
        <main className="fade-in">{children}</main>
      </body>
    </html>
  );
}
