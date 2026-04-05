import { withNanocrawl } from 'nanocrawl-sdk'

export const proxy = withNanocrawl({
  sellerWallet: process.env.NANOCRAWL_SELLER_WALLET!,
  redisUrl: process.env.REDIS_URL,
  pricing: { '/recipes/': 0.002 },
  freeRoutes: ['/', '/recipes'],
  volumeTiers: [
    { after: 10, discount: 0.25 },
    { after: 20, discount: 0.50 },
  ],
})

export const config = {
  matcher: ['/((?!_next|favicon).*)'],
}
