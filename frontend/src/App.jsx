import { useState } from 'react';
import axios from 'axios';

function App() {
  const [mensaje, setMensaje] = useState('');

  const cliente_id = 1;

  const comprar = async () => {
    try {
      const res = await axios.post('http://localhost:3001/comprar', { cliente_id });    //consumo del endpoint
      setMensaje(res.data.mensaje);
    } catch (err) {
      if (err.response) {
        setMensaje(err.response.data.mensaje);
      } else {
        setMensaje('Error al conectar con el servidor');
      }
    }
  };

  return (
    <div>
      <h1>Tienda de Maíz</h1>
      <button onClick={comprar}>Comprar Maíz</button>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}

export default App;
