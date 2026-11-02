import Link from 'next/link'
import { ChevronRight, Phone } from 'lucide-react'
import Button from '@/components/ui/Button'
import { CTA_COPY, ESTIMATE_HASH } from '@/lib/cta'
import { siteConfig } from '@/lib/metadata'

type FaqSectionCtaProps = {
  learnMoreHref: string
  learnMoreLabel: string
  quoteHref?: string
}

export default function FaqSectionCta({
  learnMoreHref,
  learnMoreLabel,
  quoteHref = ESTIMATE_HASH,
}: FaqSectionCtaProps) {
  return (
    <div className="stack-content text-center">
      <p className="text-lg font-medium text-brand-green-900">
        Still have a question? Call or send it with the quote form.
      </p>
      <div className="stack-lead flex flex-wrap justify-center gap-3">
        <Button href={quoteHref} trackLabel="FAQ Section Quote">
          {CTA_COPY.contactTeam}
        </Button>
        <Button href={`tel:${siteConfig.phone}`} variant="outline" trackLabel="FAQ Section Phone">
          <Phone size={14} />
          {siteConfig.phoneDisplay}
        </Button>
      </div>
      <p className="mt-4">
        <Link
          href={learnMoreHref}
          className="font-medium text-brand-green-700 underline underline-offset-2 transition-colors hover:text-brand-green-900"
        >
          {learnMoreLabel} <ChevronRight size={14} className="inline" />
        </Link>
      </p>
    </div>
  )
}
