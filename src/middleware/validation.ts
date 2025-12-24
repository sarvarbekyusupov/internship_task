import { Request, Response, NextFunction } from 'express';
import { CreateNoteInput, UpdateNoteInput, ValidationError, QueryParams } from '../types';

export const validateCreateNote = (req: Request, res: Response, next: NextFunction): void => {
  const errors: ValidationError[] = [];
  const { title, content } = req.body as CreateNoteInput;

  if (!title || typeof title !== 'string') {
    errors.push({ field: 'title', message: 'Title is required and must be a string' });
  } else if (title.trim().length === 0) {
    errors.push({ field: 'title', message: 'Title cannot be empty' });
  } else if (title.trim().length > 200) {
    errors.push({ field: 'title', message: 'Title cannot exceed 200 characters' });
  }

  if (!content || typeof content !== 'string') {
    errors.push({ field: 'content', message: 'Content is required and must be a string' });
  } else if (content.trim().length === 0) {
    errors.push({ field: 'content', message: 'Content cannot be empty' });
  } else if (content.trim().length > 10000) {
    errors.push({ field: 'content', message: 'Content cannot exceed 10,000 characters' });
  }

  if (errors.length > 0) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
    return;
  }

  next();
};

export const validateUpdateNote = (req: Request, res: Response, next: NextFunction): void => {
  const errors: ValidationError[] = [];
  const { title, content } = req.body as UpdateNoteInput;

  if (title !== undefined) {
    if (typeof title !== 'string') {
      errors.push({ field: 'title', message: 'Title must be a string' });
    } else if (title.trim().length === 0) {
      errors.push({ field: 'title', message: 'Title cannot be empty' });
    } else if (title.trim().length > 200) {
      errors.push({ field: 'title', message: 'Title cannot exceed 200 characters' });
    }
  }

  if (content !== undefined) {
    if (typeof content !== 'string') {
      errors.push({ field: 'content', message: 'Content must be a string' });
    } else if (content.trim().length === 0) {
      errors.push({ field: 'content', message: 'Content cannot be empty' });
    } else if (content.trim().length > 10000) {
      errors.push({ field: 'content', message: 'Content cannot exceed 10,000 characters' });
    }
  }

  if (title === undefined && content === undefined) {
    errors.push({ field: 'body', message: 'At least one field (title or content) must be provided for update' });
  }

  if (errors.length > 0) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
    return;
  }

  next();
};

export const validateQueryParams = (req: Request, res: Response, next: NextFunction): void => {
  const errors: ValidationError[] = [];
  const { page, limit, search } = req.query as QueryParams;

  if (page !== undefined) {
    const pageNum = parseInt(page, 10);
    if (isNaN(pageNum) || pageNum < 1) {
      errors.push({ field: 'page', message: 'Page must be a positive integer' });
    }
  }

  if (limit !== undefined) {
    const limitNum = parseInt(limit, 10);
    if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
      errors.push({ field: 'limit', message: 'Limit must be an integer between 1 and 100' });
    }
  }

  if (search !== undefined && typeof search !== 'string') {
    errors.push({ field: 'search', message: 'Search query must be a string' });
  } else if (search && search.length > 100) {
    errors.push({ field: 'search', message: 'Search query cannot exceed 100 characters' });
  }

  if (errors.length > 0) {
    res.status(400).json({
      success: false,
      message: 'Invalid query parameters',
      errors
    });
    return;
  }

  next();
};