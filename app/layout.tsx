import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-indigo-50 min-h-screen flex items-center justify-center p-4">
        {children}
      </body>
    </html>
  );
}