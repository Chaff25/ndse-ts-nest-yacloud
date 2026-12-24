import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  NotFoundException,
} from '@nestjs/common';
import { BooksService } from './books.service';
import type { Book } from './books.service';

@Controller('api/books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Book {
    const book = this.booksService.findOne(id);
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    return book;
  }

  @Post()
  create(@Body() book: Omit<Book, 'id'>): Book {
    return this.booksService.create(book);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() book: Partial<Book>): Book {
    const updated = this.booksService.update(id, book);
    if (!updated) {
      throw new NotFoundException('Book not found');
    }
    return updated;
  }

  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    const removed = this.booksService.remove(id);
    if (!removed) {
      throw new NotFoundException('Book not found');
    }
    return { message: 'ok' };
  }
}