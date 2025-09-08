import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { PatchUserDto } from './dtos/patch-user.dto';
import { UserService } from './providers/users.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly userService: UserService, // Injecting dependency
  ) {}

  @Get()
  public getUsers(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.userService.findAll(page, limit);
  }

  @Get('/:id')
  public getUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }

  @Post()
  public createUser(@Body() creteUserDto: CreateUserDto) {
    console.log(creteUserDto instanceof CreateUserDto);
    return 'You sent a post request to the users endpoint';
  }

  @Patch('/:id')
  public patchUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() patchUserDto: PatchUserDto,
  ) {
    console.log(id, patchUserDto);

    return 'You send a patch request to users endpoint';
  }
}
