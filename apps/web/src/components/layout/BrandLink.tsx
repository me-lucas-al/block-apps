import markUrl from '@block-apps/design/mark.svg'
import { PATHS } from '../../routing/routes'
import { PageLink } from './PageLink'

export function BrandLink() {
  return (
    <PageLink path={PATHS.home} className="brand">
      <img src={markUrl} alt="" />
      Block Apps
    </PageLink>
  )
}
