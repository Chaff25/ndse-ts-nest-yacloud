import { Injectable } from '@nestjs/common';

export interface Book {
  id: string;
  title: string;
  description?: string;
  authors?: string;
  favorite?: string;
  fileCover?: string;
  fileName?: string;
}

@Injectable()
export class BooksService {
  private books: Book[] = [];

  findAll(): Book[] {
    return this.books;
  }

  findOne(id: string): Book | undefined {
    return this.books.find((b) => b.id === id);
  }

  create(book: Omit<Book, 'id'>): Book {
    const newBook: Book = {
      ...book,
      id: String(Date.now()),
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: string, updatedBook: Partial<Book>): Book | undefined {
    const idx = this.books.findIndex((b) => b.id === id);
    if (idx === -1) return undefined;
    this.books[idx] = { ...this.books[idx], ...updatedBook, id };
    return this.books[idx];
  }

  remove(id: string): boolean {
    const idx = this.books.findIndex((b) => b.id === id);
    if (idx === -1) return false;
    this.books.splice(idx, 1);
    return true;
  }
}