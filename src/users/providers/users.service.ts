import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dtos/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  public async createUser(createUserDto: CreateUserDto) {
    const existingUser = await this.usersRepository.findOneBy({
      email: createUserDto.email,
    });

    if (existingUser) {
      throw new BadRequestException('User Already Exist');
    }

    let newUser = this.usersRepository.create(createUserDto);
    newUser = await this.usersRepository.save(newUser);

    return newUser;
  }

  public async findAll(page: number, limit: number) {
    console.log(page, limit);
    const users = await this.usersRepository.find({});

    return users;
  }

  public async findById(uuid: string) {
    const user = await this.usersRepository.findOneBy({
      uid: uuid,
    });

    if (!user) {
      throw new NotFoundException(`Can't find a user with id: ${uuid}.`);
    }

    console.log(user);

    return user;
  }
}
