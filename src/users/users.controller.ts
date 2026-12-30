import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { UsersServices } from './users.service';
import { CreateNewUserDto } from './dtos/create-new-user.dto';
import { LoginDto } from './dtos/login.dto';

@Controller('/api/users')
export class UsersController {
  constructor(private readonly usersService: UsersServices) { }
  //POST : ~/api/users/auth/login

  @Post('/auth/login')
  @HttpCode(HttpStatus.OK)
  public login(@Body() body: LoginDto) {
    return this.usersService.login(body);
  }

  //POST : ~/api/users/create

  @Post('/create')
  public createNewUser(@Body() body: CreateNewUserDto) {
    return this.usersService.createNewUser(body);
  }



}
