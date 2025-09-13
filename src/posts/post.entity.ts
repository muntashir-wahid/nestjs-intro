import { MetaOption } from 'src/meta-options/meta-option.entity';
import { Tag } from 'src/tags/tag.entity';
import { User } from 'src/users/user.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Post {
  @PrimaryGeneratedColumn('uuid')
  uid: string;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 512,
  })
  title: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  description?: string;

  @OneToOne(() => MetaOption, (metaOption) => metaOption.post, {
    cascade: true,
    nullable: true,
    // eager: true,
  })
  metaOption?: MetaOption | null;

  @ManyToOne(() => User, (user) => user.posts, {})
  author: User;

  @ManyToMany(() => Tag)
  @JoinTable()
  tags?: Tag[] | null;
}
