import { Request, Response } from 'express';
import { noteStore } from '../models/NoteStore';
import { CreateNoteInput, UpdateNoteInput, QueryParams } from '../types';
import { asyncHandler, createError } from '../middleware/errorHandler';
import { parsePagination, createPaginatedResponse, paginateArray } from '../utils/pagination';

export const getAllNotes = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { search } = req.query as QueryParams;
  const pagination = parsePagination(req.query as QueryParams);

  let allNotes;

  if (search) {
    allNotes = await noteStore.searchNotes(search);
 } else {
    allNotes = await noteStore.getAllNotes();
  }

  const totalNotes = allNotes.length;
  const paginatedNotes = paginateArray(allNotes, pagination);
  const response = createPaginatedResponse(paginatedNotes, totalNotes, pagination);

  res.status(200).json({
    success: true,
    message: 'Notes retrieved successfully',
    ...response
  });
});

export const getNoteById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw createError('Note ID is required', 400);
  }

  const note = await noteStore.getNoteById(id);

  if (!note) {
    throw createError('Note not found', 404);
  }

  res.status(200).json({
    success: true,
    message: 'Note retrieved successfully',
    data: note
  });
});

export const createNote = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { title, content } = req.body as CreateNoteInput;

  if (!title || !content) {
    throw createError('Title and content are required', 400);
  }

  const newNote = await noteStore.createNote({ title, content });

  res.status(201).json({
    success: true,
    message: 'Note created successfully',
    data: newNote
  });
});

export const updateNote = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const updateData = req.body as UpdateNoteInput;

  if (!id) {
    throw createError('Note ID is required', 400);
  }

  if (!updateData.title && !updateData.content) {
    throw createError('At least one field (title or content) must be provided', 400);
  }

  const updatedNote = await noteStore.updateNote(id, updateData);

  if (!updatedNote) {
    throw createError('Note not found', 404);
  }

  res.status(200).json({
    success: true,
    message: 'Note updated successfully',
    data: updatedNote
  });
});

export const deleteNote = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  if (!id) {
    throw createError('Note ID is required', 400);
  }

  const isDeleted = await noteStore.deleteNote(id);

  if (!isDeleted) {
    throw createError('Note not found', 404);
  }

  res.status(200).json({
    success: true,
    message: 'Note deleted successfully'
  });
});

