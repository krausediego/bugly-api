import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseDto {
  @ApiProperty()
  token: string;

  @ApiProperty()
  refreshToken: string;

  @ApiProperty()
  tokenExpires: number;

  // TODO: Implements User
  // @ApiProperty({
  //   type: () => User,
  // })
  // user: User;
}
