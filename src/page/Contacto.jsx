import './Contacto.css';

const UBICACION = 'Plaza 9 de Julio, Salta Capital, Argentina';

function Contacto() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(UBICACION)}&output=embed`;

  return (
    <main className="pagina-contacto">
      <h1 className="contacto-titulo">Plaza 9 de Julio</h1>
      <iframe
        className="contacto-mapa"
        src={mapSrc}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Mapa de la Plaza 9 de Julio, Salta"
      />
    </main>
  );
}

export default Contacto;
