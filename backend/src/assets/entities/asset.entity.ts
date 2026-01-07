import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Asset {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string; // Nazwa sprzętu

  @Column({ nullable: true })
  description: string; // Opis

  @Column('decimal', { precision: 10, scale: 2 })
  value: number; // Cena

  @Column()
  purchaseDate: Date; // Data zakupu

  @Column({ default: true })
  isActive: boolean; // Czy w użyciu

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
