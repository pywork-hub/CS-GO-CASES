import { Module } from '@nestjs/common'
import { PromocodeService } from 'src/api/promocode/promocode.service'
import { CryptoController } from './crypto.controller'
import { CryptoResolver } from './crypto.resolver'
import { CryptoService } from './crypto.service'

@Module({
	controllers: [CryptoController],
	providers: [CryptoResolver, CryptoService, PromocodeService],
})
export class CryptoModule {}
