import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Transaction } from "../../transactions/entities/transaction.entity.js";


@Entity('statement')
export class Statement {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    filename: string;

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    @OneToMany(() => Transaction, (t) => t.statement)
    transactions: Transaction[]
}