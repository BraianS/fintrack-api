import { CreateDateColumn,Column, Entity, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { TransactionType } from "./transaction.type.js";
import { Statement } from "../../statements/entities/stantement.entity.js";


@Entity('transaction')
export class Transaction {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    description: string

    @Column('decimal', { precision: 12, scale: 2 })
    amount: number;

    @Column({ type: 'enum', enum: TransactionType})
    type: TransactionType;

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    @ManyToOne(() => Statement, (s) => s.transactions, { onDelete: 'CASCADE', nullable: false })
    statement: Statement;
}