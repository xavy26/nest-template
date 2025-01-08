import { 
  Column, 
  CreateDateColumn, 
  Entity, 
  JoinColumn, 
  OneToOne, 
  PrimaryGeneratedColumn, 
  UpdateDateColumn 
} from "typeorm";

import { AuthEntity } from "src/auth/entities/auth.entity";
import { ApiProperty } from "@nestjs/swagger";

export enum RoleEnum {
  SUDO = 'SUDO',
  SUPPORT = 'SUPPORT',
  ADMIN = 'ADMIN',
  CASHIER = 'CASHIER',
  WAITER = 'WAITER',
  COOK = 'COOK',
}

@Entity({ name: "users" })
export class UserEntity {

  @ApiProperty({
    description: 'Id of the user',
    example: '123e4567-ee89-12d3-a456-426614174000',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'First name of the user',
    example: 'John',
  })
  @Column({
    type: 'varchar',
    length: 80
  })
  firstname: string;

  @ApiProperty({
    description: 'Last name of the user',
    example: 'Doe',
  })
  @Column({
    type: 'varchar',
    length: 80
  })
  lastname: string;

  @ApiProperty({
    description: 'DNI of the user',
    example: '1234567890',
    minimum: 10,
    maximum: 13,
    uniqueItems: true
  })
  @Column({
    unique: true,
    type: 'varchar',
    length: 13
  })
  dni: string;

  @ApiProperty({
    description: 'Email of the user',
    example: 'john.doe@example.com',
    format: 'email',
    uniqueItems: true
  })
  @Column({
    unique: true,
    type: 'varchar',
    length: 100
  })
  email: string;

  @ApiProperty({
    description: 'Status of the user',
    example: true,
    default: true,
  })
  @Column({
    default: true,
    name: 'is_active'
  })
  isActive: boolean;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    select: false,
    default: () => 'CURRENT_TIMESTAMP'
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamp',
    select: false,
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @OneToOne(() => AuthEntity, auth => auth.user, {
    cascade: true
  })
  @JoinColumn({name: 'auth_id'})
  auth: AuthEntity;

}
