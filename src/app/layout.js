export const metadata = {
  title: "AI Content Disclosure Kit",
  description: "Landing MVP del plugin de disclosure de contenido asistido por IA.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: "system-ui", margin: 0 }}>
        <header style={{ padding: "1rem 2rem", borderBottom: "1px solid #eee" }}>
          <strong>AI Content Disclosure Kit</strong>
          <nav style={{ float: "right" }}>
            <a href="/" style={{ marginRight: 12 }}>Inicio</a>
            <a href="/privacy">Privacidad</a>
          </nav>
        </header>
        <main style={{ padding: "2rem" }}>{children}</main>
      </body>
    </html>
  );
}
