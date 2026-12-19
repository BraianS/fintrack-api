
import { TransactionType } from "../entities/transaction.type.js";
import { IsString, IsNumber, IsEnum } from "class-validator";

export class CreateTransactionDto {

    @IsString()
    description: string;

    @IsNumber()
    amount: number;
    
    @IsEnum(TransactionType)
    type: TransactionType;
    statementId: string;
}