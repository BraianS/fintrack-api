import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransactionsModule  } from '../transactions/transaction.module.js'
import { PdfParserService } from './pdf-parser.service.js';
import { StatementsController } from './statements.controller.js';
import { StatementsService } from './statements.service.js';
import { Statement } from './entities/stantement.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Statement]), TransactionsModule],
  controllers: [StatementsController],
  providers: [StatementsService, PdfParserService],
})
export class StatementsModule {}