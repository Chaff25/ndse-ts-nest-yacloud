import { Router } from 'express';
import { container } from '../container';
import { BooksRepository } from '../classes/BooksRepository';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    const books = await repo.getBooks();
    res.json(books);
  } catch (e) {
    next(e);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    const book = await repo.getBook(req.params.id);
    if (!book) {
      res.status(404).json({ message: 'not found' });
      return;
    }
    res.json(book);
  } catch (e) {
    next(e);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    await repo.createBook(req.body);
    res.status(201).json(req.body);
  } catch (e) {
    next(e);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    await repo.updateBook(req.params.id, req.body);
    res.json({ message: 'updated' });
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);
    await repo.deleteBook(req.params.id);
    res.json({ message: 'ok' });
  } catch (e) {
    next(e);
  }
});

export default router;