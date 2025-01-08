import { 
  Column, 
  CreateDateColumn, 
  Entity, 
  OneToOne, 
  PrimaryGeneratedColumn, 
  UpdateDateColumn 
} from "typeorm";

import { UserEntity } from "src/user/entities/user.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity({ name: "auths" })
export class AuthEntity {

  @ApiProperty({
    description: 'Id of the auth',
    example: '123e4567-ee89-12d3-a456-426614174000'
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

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
    description: 'Password of the user',
    example: 'password',
    minimum: 6
  })
  @Column({
    type: 'varchar',
    length: 80
  })
  password: string;

  @ApiProperty({
    description: 'Status of the auth',
    example: true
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
    onUpdate: 'CURRENT_TIMESTAMP'
  })
  updatedAt: Date;

  @ApiProperty({
    description: 'User to which the auth belongs',
    type: () => UserEntity
  })
  @OneToOne(() => UserEntity, user => user.auth)
  user: UserEntity;

}
