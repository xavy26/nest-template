import { ApiProperty } from "@nestjs/swagger";

export class OkResponse<TData> {

  @ApiProperty({
    description: 'The status code of the response',
    example: 201
  })
  status: number;

  @ApiProperty({
    description: 'The message of the response',
    example: 'The request was execute successfuly'
  })
  message: string;

  @ApiProperty()
  data: TData;
}