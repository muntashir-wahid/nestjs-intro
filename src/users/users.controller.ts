import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { PatchUserDto } from './dtos/patch-user.dto';
import { UsersService } from './providers/users.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService, // Injecting dependency
  ) {}

  @Get()
  public getUsers(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.usersService.findAll(page, limit);
  }

  @Get('/:uuid')
  public getUser(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.usersService.findById(uuid);
  }

  @Post()
  public postUser(@Body() creteUserDto: CreateUserDto) {
    console.log(creteUserDto instanceof CreateUserDto);
    return this.usersService.createUser(creteUserDto);
  }

  @Patch('/:id')
  public patchUser(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() patchUserDto: PatchUserDto,
  ) {
    console.log(id, patchUserDto);

    return 'You send a patch request to users endpoint';
  }
}
