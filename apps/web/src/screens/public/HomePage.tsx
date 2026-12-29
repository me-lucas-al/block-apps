import type { StoreLink } from '../../adapters/readPublicLinks'
import { BlockingTargets } from './home/BlockingTargets'
import { GoodToKnow } from './home/GoodToKnow'
import { HomeHero } from './home/HomeHero'
import { HowItWorks } from './home/HowItWorks'
import { StartNow } from './home/StartNow'
import { WaitingTime } from './home/WaitingTime'

type HomePageProps = {
  readonly stores: readonly StoreLink[]
}

export function HomePage({ stores }: HomePageProps) {
  return (
    <div className="home">
      <HomeHero />
      <HowItWorks stores={stores} />
      <BlockingTargets />
      <WaitingTime />
      <GoodToKnow />
      <StartNow />
    </div>
  )
}
