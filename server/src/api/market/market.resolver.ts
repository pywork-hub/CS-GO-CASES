import { Resolver } from '@nestjs/graphql';
import { MarketService } from './market.service';

@Resolver()
export class MarketResolver {
  constructor(private readonly marketService: MarketService) {}
}
