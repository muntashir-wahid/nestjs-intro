import { MetaOption } from 'src/meta-options/meta-option.entity';
import { Column, Entity, OneToOne, PrimaryGeneratedColumn } from 'typeorm';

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
}
