import { Router } from 'express';
import { listHandler, createHandler } from '../controllers/moduleController';

const router = Router();

router.get('/', listHandler('stock'));
router.post('/', createHandler('stock'));

export default router;
