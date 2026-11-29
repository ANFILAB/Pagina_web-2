import "./Equipos.css";

type Miembro = {
  nombre: string;
  cargo: string;
  carrera: string;
  foto: string;
};

const miembros: Miembro[] = [
  { nombre: "Selena Pariona", cargo: "Líder del semillero", carrera: "Economía", foto: "/img/equipo/persona1.jpg" },
  { nombre: "María González", cargo: "Investigadora", carrera: "Economía", foto: "/img/equipo/persona2.jpg" },
  { nombre: "Juan Pérez", cargo: "Investigador", carrera: "Estadística", foto: "/img/equipo/persona3.jpg" },
];

export default function Equipos() {
  return (
    <section className="equipos" id="equipos">
      <div className="equipos-inner">
        <span className="equipos-eyebrow">Nuestro equipo</span>
        <h2>Las personas detrás de AFINLAB</h2>
        <div className="equipos-grid">
          {miembros.map((m, i) => (
            <article className="equipos-card" key={i}>
              <img src={m.foto} alt={m.nombre} />
              <h3>{m.nombre}</h3>
              <p className="equipos-cargo">{m.cargo}</p>
              <p className="equipos-carrera">{m.carrera}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}