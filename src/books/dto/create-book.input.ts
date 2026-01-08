import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateBookInput {
  name: string;

  description: string;
}
