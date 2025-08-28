import { Router } from 'express';
import { getTest, postTest, getTestWithParams } from '../controllers/testController';

const router = Router();

// GET /api/test
router.get('/', getTest);

// POST /api/test
router.post('/', postTest);

// GET /api/test/:id
router.get('/:id', getTestWithParams);

export { router as testRoutes };
