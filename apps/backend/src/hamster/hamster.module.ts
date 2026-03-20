import { Module } from '@nestjs/common';
import { HamsterController } from './hamster.controller';
import { HamsterService } from './hamster.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [HamsterController],
  providers: [HamsterService],
  exports: [HamsterService],
})
export class HamsterModule {}
