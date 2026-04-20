import { Router } from 'express';
import { listHandler, createHandler } from '../controllers/moduleController';

const router = Router();

router.get('/', listHandler('roles'));
router.post('/', createHandler('roles'));

export default router;
