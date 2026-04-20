import { Router } from 'express';
import usuariosRouter from './usuarios';
import rolesRouter from './roles';
import productosRouter from './productos';
import stockRouter from './stock';
import ventasRouter from './ventas';
import pagosRouter from './pagos';
import comprasRouter from './compras';

const router = Router();

router.use('/usuarios', usuariosRouter);
router.use('/roles', rolesRouter);
router.use('/productos', productosRouter);
router.use('/stock', stockRouter);
router.use('/ventas', ventasRouter);
router.use('/pagos', pagosRouter);
router.use('/compras', comprasRouter);

router.get('/', (_, res) => {
  res.json({ message: 'API lista para Agroquimica San Bernardo' });
});

export default router;