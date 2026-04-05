import { Module } from '@nestjs/common'
import { MarketService } from '../market/market.service'
import { SkinResolver } from './skin.resolver'
import { SkinService } from './skin.service'

@Module({
	providers: [SkinResolver, SkinService, MarketService],
})
export class SkinModule {}
