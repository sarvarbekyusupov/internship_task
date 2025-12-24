import { QueryParams, PaginatedResponse } from '../types';

export interface PaginationOptions {
  page: number;
  limit: number;
}

export const parsePagination = (query: QueryParams): PaginationOptions => {
  const page = parseInt(query.page || '1', 10);
  const limit = parseInt(query.limit || '10', 10);

  return {
    page: Math.max(1, page),
    limit: Math.min(100, Math.max(1, limit))
  };
};

export const createPaginatedResponse = <T>(
  items: T[],
  total: number,
  options: PaginationOptions
): PaginatedResponse<T> => {
  const totalPages = Math.ceil(total / options.limit);

  return {
    data: items,
    pagination: {
      page: options.page,
      limit: options.limit,
      total,
      totalPages,
      hasNext: options.page < totalPages,
      hasPrev: options.page > 1
    }
  };
};

export const paginateArray = <T>(array: T[], options: PaginationOptions): T[] => {
  const startIndex = (options.page - 1) * options.limit;
  const endIndex = startIndex + options.limit;

  return array.slice(startIndex, endIndex);
};