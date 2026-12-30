import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateNewUserDto } from './dtos/create-new-user.dto';
import { LoginDto } from './dtos/login.dto';
import { AuthProvider } from './auth.provider';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { User } from './user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersServices {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
    private readonly config: ConfigService,
    private readonly authProvider: AuthProvider,
  ) { }
  /**
   * Create a new user
   * @param createNewUserDto data for creating the new user
   * @returns JWT (access token)
   */
  public createNewUser(createNewUserDto: CreateNewUserDto) {
    return this.authProvider.createNewUser(createNewUserDto);
  }

  /**
   * Log in a user
   * @param loginDto login credentials
   * @returns JWT (access token)
   */
  public login(loginDto: LoginDto) {
    return this.authProvider.login(loginDto);
  }
  /**
   * Get Current User (Logged In User)
   * @param id id of the user
   * @returns user from database
   */

  public async getCurrentUser(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
    });
    if (!user) throw new NotFoundException('User Not Found');
    return user;
  }
}