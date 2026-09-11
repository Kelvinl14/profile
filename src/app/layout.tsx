import "./globals.css";
import { Header } from '../components/header'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=arrow_forward" />
      </head>
      <body
        className="antialiased font-sans bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100"
      >
        <Header/>

        {children}
      </body>
    </html>
  );
}
