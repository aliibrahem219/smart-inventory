import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { CreateNewUserDto } from './dtos/create-new-user.dto';
import { LoginDto } from './dtos/login.dto';
import { JWTPayloadType, AccessTokenType } from '../utils/types';
import * as bcrypt from 'bcryptjs';

import { randomBytes } from 'node:crypto';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class AuthProvider {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) { }

  /**
   * Create New User
   *@param createNewUserDto data for creating new user
   *@returns New User
   */
  public async createNewUser(dto: CreateNewUserDto) {
    const { email, password, name, role } = dto;
    const exists = await this.usersRepository.findOne({ where: { email } });
    if (exists) throw new BadRequestException('User already exists');

    const user = await this.usersRepository.save(
      this.usersRepository.create({
        email,
        name,
        role,
        password: await this.hashPassword(password),
      }),
    );

    return { id: user.id, email: user.email, name: user.name, role: user.role };
  }
  /**
   * Login User
   * @param loginDto data to login to user account
   * @returns JWT (access token )
   *
   */
  public async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user) throw new BadRequestException('Invalid Email Or Password');
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch)
      throw new BadRequestException('Invalid Email Or Password');
    const accessToken = await this.generateJWT({
      id: user.id,
      role: user.role,
    });

    return { accessToken };
  }
  /**
   * Hashing Password
   * @param password  Plain Text Password
   * @returns hashed password
   */
  public async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }

  /**
   * Generate JSON Web Token
   * @param payload  JWT payload
   * @returns token
   */
  private generateJWT(payload: JWTPayloadType): Promise<string> {
    return this.jwtService.signAsync(payload);
  }

}
