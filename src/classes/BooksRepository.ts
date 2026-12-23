import { injectable } from 'inversify';
import { Book } from '../interfaces/Book';
import { BookModel } from '../models/Book';

@injectable()
export class BooksRepository {
  async createBook(book: Book): Promise<void> {
    await BookModel.create(book);
  }

  async getBook(id: string): Promise<Book | null> {
    return BookModel.findOne({ id }).lean();
  }

  async getBooks(): Promise<Book[]> {
    return BookModel.find().lean();
  }

  async updateBook(id: string, updatedBook: Book): Promise<void> {
    await BookModel.updateOne({ id }, updatedBook);
  }

  async deleteBook(id: string): Promise<void> {
    await BookModel.deleteOne({ id });
  }
}