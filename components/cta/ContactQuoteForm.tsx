import QuoteForm from '@/components/ui/QuoteForm'

export default function ContactQuoteForm() {
  return (
    <QuoteForm
      variant="light"
      formLocation="Contact Page"
      compact
      lockService={false}
    />
  )
}
