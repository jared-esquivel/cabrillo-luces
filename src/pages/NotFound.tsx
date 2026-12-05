import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { PageHero } from '../components/sections/PageHero'
import { Button } from '../components/ui/Button'
import { TextLink } from '../components/ui/TextLink'

export default function NotFound() {
  useDocumentMeta({ title: 'Page not found', description: 'The page you were looking for could not be found.' })

  return (
    <>
      <PageHero lines={['This light', <span key="b" className="text-luces-sunrise">went out.</span>]} intro="We couldn’t find that page. It may have moved, or the link may be incomplete.">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button to="/" variant="orange">
            Back home
          </Button>
          <TextLink to="/events" tone="light">
            Explore events
          </TextLink>
        </div>
      </PageHero>
      <div className="h-[calc(var(--wave-height)+4rem)] bg-luces-white" />
    </>
  )
}
