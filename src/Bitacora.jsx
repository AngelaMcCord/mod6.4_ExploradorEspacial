// src/Bitacora.jsx
import React, { useState, useEffect, useRef } from 'react';

function Bitacora({ onSelectPlaneta }) {
  const [planetas, setPlanetas] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('planetas')) || [];
    } catch {
      return [];
    }
  });

  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imagenFile, setImagenFile] = useState(null);
  const inputImagenRef = useRef(null);

  // Guardar en localStorage cuando cambie la lista
  useEffect(() => {
    localStorage.setItem('planetas', JSON.stringify(planetas));
  }, [planetas]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevo = {
      nombre,
      descripcion,
      imagen: imagenFile ? URL.createObjectURL(imagenFile) : null,
      creadoEn: new Date().toISOString()
    };
    setPlanetas(prev => [nuevo, ...prev]);
    setNombre('');
    setDescripcion('');
    setImagenFile(null);
    if (inputImagenRef.current) inputImagenRef.current.value = '';
  };

  const handleDelete = (index) => {
    const copia = [...planetas];
    copia.splice(index, 1);
    setPlanetas(copia);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Bitácora de Exploración</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
        <input
          type="text"
          placeholder="Nombre del planeta"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImagenFile(e.target.files[0] || null)}
          ref={inputImagenRef}
        />
        <button type="submit">Guardar en la bitácora</button>
      </form>

      <h3 style={{ marginTop: 16 }}>Planetas registrados</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {planetas.map((p, i) => (
          <li key={i} style={{ marginBottom: 12, borderBottom: '1px solid #eee', paddingBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>{p.nombre}</strong>
                <div style={{ fontSize: 12 }}>{new Date(p.creadoEn).toLocaleString()}</div>
              </div>
              <div>
                <button onClick={() => onSelectPlaneta(p)}>Ver</button>
                <button onClick={() => handleDelete(i)} style={{ marginLeft: 6 }}>Eliminar</button>
              </div>
            </div>
            <p style={{ marginTop: 6 }}>{p.descripcion}</p>
            {p.imagen && <img src={p.imagen} alt={p.nombre} style={{ maxWidth: 200, borderRadius: 6 }} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Bitacora;