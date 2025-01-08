import { Repository } from "typeorm";
import { ExtractJwt, Strategy } from "passport-jwt";

import { Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { PassportStrategy } from "@nestjs/passport";

import { AuthEntity } from "../entities/auth.entity";
import { IJwtPayload } from "../interfaces/jwt-payload";
import { AppConfigService } from "src/config/config.service";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

  constructor(

    @InjectRepository(AuthEntity)
    private readonly authRepo: Repository<AuthEntity>,

    private readonly configService: AppConfigService,

  ) {
    super({
      secretOrKey: configService.cryptoConfig.jwt.secret,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }

  async validate(payload: IJwtPayload): Promise<AuthEntity> {
    const { authId } = payload;

    const auth = await this.authRepo.findOne({
      where: { id: authId },
      relations: {
        user: true,
      }
    });

    if (!auth || !auth.isActive) throw new UnauthorizedException('Auth not found or is not active');

    if (!auth.user.isActive) throw new UnauthorizedException('User is not active');

    return auth;
  }
  
}