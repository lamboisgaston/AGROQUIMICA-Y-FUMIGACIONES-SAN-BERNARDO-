import { Router } from 'express';
import { listHandler, createHandler } from '../controllers/moduleController';

const router = Router();

router.get('/', listHandler('compras'));
router.post('/', createHandler('compras'));

export default router;
