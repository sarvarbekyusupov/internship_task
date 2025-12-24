import { Router } from 'express';
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
} from '../controllers/notesController';
import { validateCreateNote, validateUpdateNote, validateQueryParams } from '../middleware/validation';

const router = Router();

router.get('/', validateQueryParams, getAllNotes);
router.get('/:id', getNoteById);
router.post('/', validateCreateNote, createNote);
router.put('/:id', validateUpdateNote, updateNote);
router.delete('/:id', deleteNote);

export default router;