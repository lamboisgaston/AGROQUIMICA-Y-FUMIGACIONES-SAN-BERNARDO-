import { Router } from 'express';
import { listHandler, createHandler } from '../controllers/moduleController';

const router = Router();

router.get('/', listHandler('ventas'));
router.post('/', createHandler('ventas'));

export default router;
