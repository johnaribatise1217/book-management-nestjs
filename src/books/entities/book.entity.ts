import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType()
@Entity({name: 'books'})
export class Book {
  @Field()
  @PrimaryGeneratedColumn()
  id: number;
  
  @Field()
  @Column({unique: true})
  name: string;

  @Field()
  @Column({type: 'text', nullable: false})
  description: string;
}
