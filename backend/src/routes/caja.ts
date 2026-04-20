import { Router, Request, Response } from 'express';
import { listHandler, createHandler } from '../controllers/moduleController';

const router = Router();

// Usamos "as any" momentáneamente para decirle a TS que confíe en nosotros
// O mejor aún, definimos la ruta así:
router.get('/', listHandler('caja') as any);
router.post('/', createHandler('caja') as any);

export default router;