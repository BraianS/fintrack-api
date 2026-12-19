import { BadRequestException, Injectable } from '@nestjs/common';
import { TransactionType } from '../transactions/entities/transaction.type.js';
// eslint-disable-next-line @typescript-eslint/no-require-imports

import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pdf = require('pdf-parse');

export interface ParsedTransaction {
  description: string;
  amount: number;
  type: TransactionType;
  date: string; // YYYY-MM-DD
}

@Injectable()
export class PdfParserService {
  async parse(buffer: Buffer): Promise<ParsedTransaction[]> {
    const { text } = await pdf(buffer);
    const lines = text.split('\n').map((l: string) => l.trim()).filter(Boolean);

    // Formato esperado por linha: "15/03/2026 Mercado Extra -152,30"
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})\s+(.+?)\s+(-?[\d.]+,\d{2})$/;
    const result: ParsedTransaction[] = [];

    for (const line of lines) {
      const m = line.match(regex);
      if (!m) continue;

      const [, dd, mm, yyyy, description, rawAmount] = m;
      const value = parseFloat(rawAmount.replace(/\./g, '').replace(',', '.'));

      result.push({
        description,
        amount: Math.abs(value),
        type: value < 0 ? TransactionType.EXPENSE : TransactionType.INCOME,
        date: `${yyyy}-${mm}-${dd}`,
      });
    }

    if (result.length === 0) {
      throw new BadRequestException('Nenhuma transação encontrada no PDF');
    }
    return result;
  }
}