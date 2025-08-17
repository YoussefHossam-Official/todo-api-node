import { Router } from 'express';
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  toggleComplete,
} from '../controllers/taskController.js';

const router = Router();

router.route('/').post(createTask).get(getTasks);
router.route('/:id').get(getTaskById).patch(updateTask).delete(deleteTask);
router.patch('/:id/toggle', toggleComplete);

export default router;
