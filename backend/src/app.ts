import express from 'express';
import cors from 'cors';
import router from './routes/index'; // Importamos el archivo donde tenés stock, ventas, etc.

const app = express();

app.use(cors());
app.use(express.json());

// Agregamos esta línea para que el servidor use todas tus rutas
app.use('/api', router); 

app.get('/', (_req, res) => {
  res.json({
    ok: true,
    message: 'Backend funcionando'
  });
});

export default app;