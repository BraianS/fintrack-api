import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TransactionsService } from '../transactions/transactions.service.js';
import { PdfParserService } from './pdf-parser.service.js';
import { Statement } from './entities/stantement.entity.js';
import { Express } from 'express';


@Injectable()
export class StatementsService {
  constructor(
    @InjectRepository(Statement) private readonly repo: Repository<Statement>,
    private readonly parser: PdfParserService,
    private readonly transactions: TransactionsService,
  ) {}

  async processUpload(file: Express.Multer.File) {
    const parsed = await this.parser.parse(file.buffer);

    const statement = await this.repo.save(this.repo.create({ filename: file.originalname }));
    const saved = await this.transactions.saveMany(
      parsed.map((p) => ({ ...p, statement })),
    );

    return { statementId: statement.id, imported: saved.length };
  }

  findAll() {
    return this.repo.find({ order: { created_at: 'DESC' } });
  }
}