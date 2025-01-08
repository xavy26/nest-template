import { Repository } from 'typeorm';
import { compareSync, hashSync } from 'bcrypt';

import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  UnauthorizedException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { 
  CreateAuthDto, 
  LoginAuthDto, 
  UpdateAuthDto 
} from './dto';
import { AuthEntity } from './entities/auth.entity';
import { AppConfigService } from 'src/config/config.service';
import { IJwtPayload } from './interfaces/jwt-payload';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {

  private readonly logger = new Logger(AuthService.name);
  
  constructor(
    
    @InjectRepository(AuthEntity)
    private readonly authRepo: Repository<AuthEntity>,
    
    private readonly configService: AppConfigService,
    private readonly jwtService: JwtService,
    private readonly userServ: UserService,

  ) { }

  async register(createAuthDto: CreateAuthDto) {
    try {
      const createUserDto: CreateUserDto = {
        firstname: createAuthDto.firstname,
        lastname: createAuthDto.lastname,
        dni: createAuthDto.dni,
        email: createAuthDto.email,
        role: createAuthDto.role,
      }
      const user  = (await this.userServ.create(createUserDto)).data;
      const auth = this.authRepo.create({
        email: createAuthDto.email,
        password: hashSync(
          createAuthDto.password,
          this.configService.cryptoConfig.bcrypt.salt
        ),
        user
      });
      const res = await this.authRepo.save(auth);
      return {
        status: 201,
        message: 'User register successfully',
        data: res,
      }
    } catch (error) {
      this.handleDBException(error);      
    }
  }

  async login(loginAuthDto: LoginAuthDto) {
    try {
      const { email, password } = loginAuthDto;
      const auth = await this.authRepo.findOne({ 
        where: { email } ,
        relations: {
          user: true,
        }
      });
      if (!auth) 
        throw new UnauthorizedException('Invalid credentials');
      if (compareSync(password, auth.password)) {
        const token = this.getJwtToken({
          authId: auth.id,
          userId: auth.user.id,
          // role: auth.user.role,
        });
        return { 
          staus: 200,
          message: 'User logged in successfully',
          data: {
            token,
            user: auth.user
          },
        };
      }
    } catch (error) {
      this.logger.error(error);
      throw new InternalServerErrorException('Error logging in');
    }
  }

  private getJwtToken(payload: IJwtPayload) {
    return this.jwtService.sign(payload);
  }

  async update(id: string, updateAuthDto: UpdateAuthDto) {
    try {
      if (updateAuthDto.password)
        updateAuthDto.password = hashSync(
          updateAuthDto.password,
          this.configService.cryptoConfig.bcrypt.salt
        );
      const auth = await this.authRepo.preload({ id, ...updateAuthDto });
      if (!auth) throw new NotFoundException(`Auth with id: ${id} not found`);
      const res = await this.authRepo.save(auth);
      return res;
    } catch (error) {
      this.handleDBException(error);
    }
  }

  async remove(id: string) {
    try {
      const auth = await this.authRepo.findOne({ where: { id } });
      if (!auth) throw new BadRequestException(`Auth with id: ${id} not found`);
      const res = await this.authRepo.remove(auth);
      return res;
    } catch (error) {
      this.handleDBException(error);
    }
  }

  private handleDBException(error: any) {
    this.logger.error(error);
    if (error.code === '23505') {
      throw new BadRequestException('Email or DNI already exists');
    } else if (error.code === '22P02') {
      throw new BadRequestException('Invalid data type');
    } else {
      throw error;
    }
  }
}
