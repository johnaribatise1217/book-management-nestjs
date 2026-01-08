import { Injectable } from '@nestjs/common';
import { CreateBookInput } from './dto/create-book.input';
import { UpdateBookInput } from './dto/update-book.input';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private booksRepository: Repository<Book>,
  ){}

  create(createBookInput: CreateBookInput) {
    const book = this.booksRepository.create(createBookInput);
    return this.booksRepository.save(book);
  } 

  findAll() {
    return this.booksRepository.find();
  }

  findOne(id: number) {
    return this.booksRepository.findOneBy({ id });
  }

  update(id: number, updateBookInput: UpdateBookInput) {
    return this.booksRepository.update(id, updateBookInput);
  }

  remove(id: number) {
    return this.booksRepository.delete(id);
  }
}
