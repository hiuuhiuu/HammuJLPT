import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('verify')
  async verify(@Body('token') token: string) {
    const user = await this.authService.verifyToken(token);
    return { uid: user.id, email: user.email };
  }
}
