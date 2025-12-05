// src/Planeta.jsx
import React, { useEffect } from 'react';

function Planeta({ nombre }) {
  useEffect(() => {
    console.log(`¡El planeta ${nombre} ha aparecido!`); // Montaje
    return () => {
      console.log(`¡El planeta ${nombre} ha desaparecido!`); // Desmontaje
    };
  }, [nombre]); // si nombre cambia, el efecto se volverá a ejecutar

  return (
    <div style={{ padding: '8px', border: '1px solid #ccc', borderRadius: 6, marginBottom: 6 }}>
      <strong>{nombre}</strong>
    </div>
  );
}

export default Planeta;