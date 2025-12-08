import React, { useState, useEffect, useMemo, useRef } from 'react';
import Planeta from './Planeta';
import Bitacora from './Bitacora';

function App() {
  const [distancia, setDistancia] = useState(0);
  const [combustible, setCombustible] = useState(100);
  const [estadoNave, setEstadoNave] = useState('En órbita'); // 'En órbita' | 'Aterrizando' | 'Sin combustible'
  const [planetasVisitados, setPlanetasVisitados] = useState([]);
  const [planetaSeleccionado, setPlanetaSeleccionado] = useState(null);

  const intervaloRef = useRef(null);

  // --- Control del intervalo según estadoNave (NO depende de combustible) ---
  useEffect(() => {
    // limpiar intervalo previo si existe
    if (intervaloRef.current) {
      clearInterval(intervaloRef.current);
      intervaloRef.current = null;
    }

    // Si estamos sin combustible, no iniciar intervalos
    if (estadoNave === 'Sin combustible') {
      return;
    }

    // Crear intervalo según el modo
    if (estadoNave === 'En órbita') {
      intervaloRef.current = setInterval(() => {
        setDistancia(prev => prev + 10); // avanzar
        setCombustible(prev => Math.max(prev - 1, 0)); // consumo leve
      }, 1000);
    } else if (estadoNave === 'Aterrizando') {
      intervaloRef.current = setInterval(() => {
        setDistancia(prev => Math.max(prev - 20, 0)); // acercarse
        setCombustible(prev => Math.max(prev - 3, 0)); // consumo mayor
      }, 1000);
    }

    // cleanup al cambiar estadoNave o desmontar
    return () => {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
        intervaloRef.current = null;
      }
    };
  }, [estadoNave]);

  // --- Vigilar combustible en un efecto separado ---
  // Cuando combustible llega a 0: detener intervalo y marcar estado
  useEffect(() => {
    if (combustible <= 0) {
      // detener cualquier intervalo en ejecución
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
        intervaloRef.current = null;
      }
      // actualizar estado si aún no está en "Sin combustible"
      setEstadoNave(prev => (prev !== 'Sin combustible' ? 'Sin combustible' : prev));
    }
  }, [combustible]);

  // Mensaje memoizado del estado
  const mensajeEstado = useMemo(() => `Estado: ${estadoNave}`, [estadoNave]);

  // --- Handlers ---
  const handleAterrizar = () => {
    // Si no hay combustible o ya está aterrizando, no hacer nada
    if (combustible <= 0 || estadoNave === 'Aterrizando') return;

    setEstadoNave('Aterrizando');
    const nuevoPlaneta = `Planeta-${Date.now()}`;
    setPlanetasVisitados(prev => [nuevoPlaneta, ...prev]);
  };

  const handleVolverOrbita = () => {
    // Solo permitir volver a órbita si hay combustible
    if (combustible > 0) {
      setEstadoNave('En órbita');
    } else {
      // si no hay combustible, aseguramos que el estado siga siendo "Sin combustible"
      setEstadoNave('Sin combustible');
    }
  };

  const onSelectPlanetaDesdeBitacora = (planeta) => {
    setPlanetaSeleccionado(planeta);
  };

  // --- Render ---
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
            <button
              onClick={handleAterrizar}
              disabled={combustible <= 0 || estadoNave === 'Aterrizando'}
            >
              Aterrizar
            </button>

            <button
              onClick={handleVolverOrbita}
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
          {planetaSeleccionado.imagen && (
            <img src={planetaSeleccionado.imagen} alt={planetaSeleccionado.nombre} style={{ maxWidth: 220 }} />
          )}
          <div style={{ marginTop: 8 }}>
            <button onClick={() => setPlanetaSeleccionado(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
