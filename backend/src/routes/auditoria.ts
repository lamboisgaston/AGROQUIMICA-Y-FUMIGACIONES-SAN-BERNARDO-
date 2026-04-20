import { Router } from 'express';
import { auditList } from '../controllers/auditoriaController';

const router = Router();

router.get('/', auditList);

export default router;
