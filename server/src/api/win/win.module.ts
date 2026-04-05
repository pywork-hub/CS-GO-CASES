import { Module } from '@nestjs/common'
import { TelegramService } from 'src/api/telegram/telegram.service'
import { MarketService } from '../market/market.service'
import { WinResolver } from './win.resolver'
import { WinService } from './win.service'

@Module({
	providers: [WinResolver, WinService, TelegramService, MarketService],
})
export class WinModule {}
