import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <main className="mx-auto min-h-screen w-full max-w-6xl p-6">{children}</main>
      </body>
    </html>
  );
}
