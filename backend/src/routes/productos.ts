import { Router } from 'express';
import { listHandler, createHandler } from '../controllers/moduleController';

const router = Router();

router.get('/', listHandler('productos'));
router.post('/', createHandler('productos'));

export default router;
