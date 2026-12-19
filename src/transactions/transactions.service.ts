import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity.js';
import { CreateTransactionDto } from './dto/create-transaction.dto.js';
import { TransactionType } from './entities/transaction.type.js';


@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private readonly repo: Repository<Transaction>,
  ) {}

  create(dto: CreateTransactionDto) {
    return this.repo.save(this.repo.create(dto));
  }

  saveMany(items: Partial<Transaction>[]) {
    return this.repo.save(items);
  }

  findAll() {
    return this.repo.find({ order: { created_at: 'DESC' } });
  }

  async summary() {
    const all = await this.repo.find();
    const sum = (type: TransactionType) =>
      all.filter((t) => t.type === type).reduce((acc, t) => acc + Number(t.amount), 0);

    const income = sum(TransactionType.INCOME);
    const expense = sum(TransactionType.EXPENSE);
    return { income, expense, balance: income - expense };
  }
}