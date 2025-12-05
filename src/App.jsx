// src/App.jsx
import React, { useState, useEffect, useMemo } from 'react';
import Planeta from './Planeta';
import Bitacora from './Bitacora';

function App() {
  const [distancia, setDistancia] = useState(0);
  const [combustible, setCombustible] = useState(100);
  const [estadoNave, setEstadoNave] = useState('En órbita');
  const [planetasVisitados, setPlanetasVisitados] = useState([]);
  const [planetaSeleccionado, setPlanetaSeleccionado] = useState(null);

  // Montaje: iniciar simulación de vuelo
  useEffect(() => {
    console.log('¡El panel de control está listo!');

    const intervalo = setInterval(() => {
      setDistancia(prev => prev + 10); // aumentamos distancia
      setCombustible(prev => Math.max(prev - 2, 0)); // reducimos combustible sin bajar de 0
    }, 1000);

    return () => {
      clearInterval(intervalo);
      console.log('El panel de control se ha apagado.');
    };
  }, []); // [] => solo en montaje y limpieza en desmontaje

  // Actualización: cuando cambia el combustible
  useEffect(() => {
    console.log('¡Combustible actualizado!', combustible);
    if (combustible === 0) {
      setEstadoNave('Sin combustible');
    }
  }, [combustible]);

  // useMemo para memoizar un mensaje derivado de estadoNave
  const mensajeEstado = useMemo(() => {
    console.log('Recalculando mensajeEstado'); // verás esto solo cuando cambie estadoNave
    return `Estado: ${estadoNave}`;
  }, [estadoNave]);

  const handleAterrizar = () => {
    setEstadoNave('Aterrizando');
    const nuevoPlaneta = `Planeta-${Date.now()}`; // nombre temporal único
    setPlanetasVisitados(prev => [nuevoPlaneta, ...prev]);
    // opcional: también podrías abrir la bitácora para añadir detalles
  };

  const onSelectPlanetaDesdeBitacora = (planeta) => {
    setPlanetaSeleccionado(planeta);
    // podrías también añadirlo a planetasVisitados si quieres
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Inter, Arial, sans-serif' }}>
      <h1>Panel de Control — Explorador Espacial</h1>

      <section style={{ display: 'flex', gap: 20 }}>
        <div style={{ flex: 1, padding: 12, border: '1px solid #ddd', borderRadius: 8 }}>
          <h2>Estado de vuelo</h2>
          <p><strong>Distancia:</strong> {distancia} km</p>
          <p><strong>Combustible:</strong> {combustible}%</p>
          <p><strong>{mensajeEstado}</strong></p>

          <div style={{ marginTop: 12 }}>
            <button onClick={handleAterrizar} disabled={combustible <= 0}>
              Aterrizar
            </button>
            <button
              onClick={() => { setEstadoNave('En órbita'); }}
              style={{ marginLeft: 8 }}
            >
              Cancelar / Volver a órbita
            </button>
          </div>
        </div>

        <div style={{ width: 360 }}>
          <h2>Planetas Visitados</h2>
          {planetasVisitados.length === 0 && <p>No has visitado planetas aún.</p>}
          {planetasVisitados.map((p, i) => (
            <Planeta key={p + i} nombre={p} />
          ))}
        </div>
      </section>

      <Bitacora onSelectPlaneta={onSelectPlanetaDesdeBitacora} />

      {planetaSeleccionado && (
        <div style={{ marginTop: 16, padding: 12, border: '1px solid #aaa', borderRadius: 8 }}>
          <h3>Planeta seleccionado en bitácora</h3>
          <strong>{planetaSeleccionado.nombre}</strong>
          <p>{planetaSeleccionado.descripcion}</p>
          {planetaSeleccionado.imagen && <img src={planetaSeleccionado.imagen} alt={planetaSeleccionado.nombre} style={{ maxWidth: 220 }} />}
          <div style={{ marginTop: 8 }}>
            <button onClick={() => setPlanetaSeleccionado(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;