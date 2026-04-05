import { Module } from '@nestjs/common';
import { PromocodeService } from './promocode.service';
import { PromocodeResolver } from './promocode.resolver';

@Module({
  providers: [PromocodeResolver, PromocodeService],
})
export class PromocodeModule {}
