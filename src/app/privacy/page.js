export default function PrivacyPage() {
  return (
    <>
      <h1>Política de Privacidad (MVP)</h1>
      <p>
        Este sitio y el plugin “AI Content Disclosure Kit” no recogen datos personales (PII) por defecto.
        La telemetría del plugin, si se activa, es agregada y no contiene PII. El aviso del plugin usa
        almacenamiento local del navegador para recordar el “cerrar” (no se envía al servidor).
      </p>
      <ul>
        <li>Licencias: validación segura por clave y dominio, vía TLS.</li>
        <li>Cookies: no utilizamos cookies propias en esta landing.</li>
        <li>Contacto/soporte: abre un issue en GitHub.</li>
      </ul>
      <p>Esta política es un borrador para el MVP y puede actualizarse.</p>
    </>
  );
}
