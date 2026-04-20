import { Router } from 'express';
import { listHandler, createHandler } from '../controllers/moduleController';

const router = Router();

router.get('/', listHandler('pagos'));
router.post('/', createHandler('pagos'));

export default router;
