import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { CURRENT_STAMP } from '../utils/constants';
import { UserType } from '../utils/enums';
import { Exclude } from 'class-transformer';
@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ type: 'varchar', length: '150' })
  name: string;
  @Column({ type: 'varchar', length: '250', unique: true })
  email: string;
  @Column()
  @Exclude()
  password: string;
  @Column({ type: 'enum', enum: UserType, default: UserType.WORKER })
  role: UserType;
  @CreateDateColumn({ type: 'timestamp', default: () => CURRENT_STAMP })
  createdAt: Date;
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => CURRENT_STAMP,
    onUpdate: CURRENT_STAMP,
  })
  updatedAt: Date;
}
