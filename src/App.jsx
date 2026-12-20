import { useMemo, useState } from "react";

const money = (value, currency) => new Intl.NumberFormat("es-ES", {
  style: "currency", currency, maximumFractionDigits: 0
}).format(Number(value) || 0);

export default function App() {
  const [teacher, setTeacher] = useState("");
  const [student, setStudent] = useState("");
  const [subject, setSubject] = useState("Matemáticas");
  const [sessions, setSessions] = useState(8);
  const [price, setPrice] = useState(25);
  const [materials, setMaterials] = useState(0);
  const [currency, setCurrency] = useState("EUR");
  const [expiry, setExpiry] = useState(14);

  const total = useMemo(() => (Number(sessions) || 0) * (Number(price) || 0) + (Number(materials) || 0), [sessions, price, materials]);
  const perSession = Number(sessions) ? total / Number(sessions) : 0;

  return <div className="page">
    <header className="header">
      <a className="logo" href="#"><span className="logo-symbol">t</span> TutorPropuesta</a>
      <div className="header-note"><span className="status-dot" /> Gratis · Sin cuenta</div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="eyebrow">HERRAMIENTAS PARA PROFESORES PARTICULARES</div>
          <h1>Convierte una consulta en un <em>sí.</em></h1>
          <p>Prepara una propuesta de clases clara, con precio y plan definidos. Compártela con tu próximo alumno o guárdala como PDF.</p>
        </div>
      </section>

      <section className="workspace" aria-label="Generador de propuestas">
        <div className="form-panel">
          <div className="panel-heading"><span className="step">01</span><div><h2>Completa la propuesta</h2><p>Solo necesitas los datos básicos del paquete.</p></div></div>
          <label>Tu nombre
            <input value={teacher} onChange={(e) => setTeacher(e.target.value)} placeholder="Ej. Laura Martín" />
          </label>
          <label>Nombre del alumno o familia
            <input value={student} onChange={(e) => setStudent(e.target.value)} placeholder="Ej. Alex y familia" />
          </label>
          <label>Asignatura
            <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Ej. Matemáticas" />
          </label>
          <label>Moneda
            <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
              <option value="EUR">Euro (EUR)</option>
              <option value="USD">Dólar estadounidense (USD)</option>
              <option value="MXN">Peso mexicano (MXN)</option>
              <option value="COP">Peso colombiano (COP)</option>
              <option value="ARS">Peso argentino (ARS)</option>
              <option value="CLP">Peso chileno (CLP)</option>
            </select>
          </label>
          <div className="input-row">
            <label>Número de clases
              <input type="number" min="1" max="200" value={sessions} onChange={(e) => setSessions(e.target.value)} />
            </label>
            <label>Precio por clase (€)
              <input type="number" min="0" step="1" value={price} onChange={(e) => setPrice(e.target.value)} />
            </label>
          </div>
          <div className="input-row">
            <label>Materiales (€)
              <input type="number" min="0" step="1" value={materials} onChange={(e) => setMaterials(e.target.value)} />
            </label>
            <label>Oferta válida (días)
              <input type="number" min="1" max="90" value={expiry} onChange={(e) => setExpiry(e.target.value)} />
            </label>
          </div>
          <p className="form-hint"><span>i</span> Es una propuesta comercial, no una factura ni un documento fiscal.</p>
          <button className="print-button" onClick={() => window.print()}><span>↗</span> Imprimir o guardar como PDF</button>
        </div>

        <article className="proposal" aria-label="Vista previa de propuesta">
          <div className="proposal-topline"><span>PROPUESTA DE CLASES</span><span className="proposal-mark">TP</span></div>
          <div className="proposal-title">
            <span className="proposal-kicker">UN PLAN A TU MEDIDA</span>
            <h2>{subject || "Tu asignatura"}<br/><em>con un rumbo claro.</em></h2>
            <p>Un paquete de clases pensado para avanzar paso a paso y ganar confianza.</p>
          </div>
          <div className="proposal-meta">
            <div><span>PARA</span><strong>{student || "Nombre del alumno"}</strong></div>
            <div><span>PROFESOR/A</span><strong>{teacher || "Tu nombre"}</strong></div>
          </div>
          <div className="package-box">
            <div className="package-main"><div><span>PAQUETE</span><strong>{sessions || 0} clases particulares</strong></div><div className="package-price">{money(total, currency)}</div></div>
            <div className="package-detail"><span>{money(price, currency)} por clase</span><span>Materiales: {money(materials, currency)}</span></div>
          </div>
          <div className="included">
            <h3>¿Qué incluye?</h3>
            <ul><li><span>✓</span> Clases individuales de {subject || "la asignatura"}</li><li><span>✓</span> Plan adaptado al ritmo del alumno</li><li><span>✓</span> Resumen de próximos pasos</li></ul>
          </div>
          <div className="proposal-footer">
            <div><span>INVERSIÓN POR CLASE</span><strong>{money(perSession, currency)}</strong></div>
            <div><span>PROPUESTA VÁLIDA</span><strong>{expiry || 0} días</strong></div>
          </div>
          <p className="proposal-note">Las fechas y el horario se acuerdan al aceptar la propuesta.</p>
        </article>
      </section>

      <section className="how-it-works">
        <div><span className="number">01</span><h3>Define el paquete</h3><p>Ajusta asignatura, número de clases y precio.</p></div>
        <div><span className="number">02</span><h3>Personaliza</h3><p>Añade tu nombre y el de la familia.</p></div>
        <div><span className="number">03</span><h3>Preséntalo</h3><p>Descarga el PDF y envíalo a tu cliente.</p></div>
      </section>
    </main>
    <footer><a className="logo footer-logo" href="#"><span className="logo-symbol">t</span> TutorPropuesta</a><p>Una herramienta sencilla para hacer más claro el valor de tus clases.</p></footer>
  </div>;
}
