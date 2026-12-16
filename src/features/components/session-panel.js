// Recibe únicamente datos de presentación de una sesión validada en servidor.
export default function SessionPanel({ session }) {
  const name = [session.profile.first_name, session.profile.last_name].filter(Boolean).join(" ");
  return (
    <section aria-label="Sesión actual">
      <p>Sesión iniciada{name ? `: ${name}` : "."}</p>
      <p>Institución: {session.activeMembership.institution.name}</p>
    </section>
  );
}
