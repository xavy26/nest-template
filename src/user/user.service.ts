import { BadRequestException, Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserService {

  private readonly logger = new Logger(UserService.name);

  constructor(

    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,

  ) { }

  async create(createUserDto: CreateUserDto) {
    try {
      const user = this.userRepo.create(createUserDto);

      const res = await this.userRepo.save(user);
      return {
        status: 201,
        data: res,
        message: 'User created successfully'
      }
    } catch (error) {
      this.handleDBException(error);
    }
  }

  findAll() {
    return `This action returns all user`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  private handleDBException(error: any) {
    if (error.code === '23505')
      throw new BadRequestException('DNI or email already exists');
    if (error.code === '22P02')
      throw new BadRequestException('Invalid data type');
    this.logger.error(error);
    throw new InternalServerErrorException('Error creating user');
  }
}
