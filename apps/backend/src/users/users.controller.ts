import { Controller, Get, Post, Patch, Body, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { SupabaseGuard } from '../common/guards/supabase.guard';

@Controller('users')
@UseGuards(SupabaseGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  async getMe(@Req() req: any) {
    return this.usersService.findBySupabaseUid(req.user.id);
  }

  /**
   * 회원가입 후 users 행 초기화
   * body: { nickname, jlptLevel }
   */
  @Post('init')
  async initUser(@Req() req: any, @Body() body: { nickname: string; jlptLevel?: string }) {
    return this.usersService.initUser(
      req.user.id,
      req.user.email,
      body.nickname,
      body.jlptLevel ?? 'N5',
    );
  }

  @Post('attendance')
  async attendance(@Req() req: any) {
    return this.usersService.checkAttendance(req.user.id);
  }

  @Patch('me')
  async updateMe(
    @Req() req: any,
    @Body() body: { nickname?: string; jlptLevel?: string }
  ) {
    return this.usersService.updateUser(req.user.id, body);
  }
}
