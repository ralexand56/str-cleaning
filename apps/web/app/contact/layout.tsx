/** The contact page is a client component, so its metadata lives here. */
export const metadata = {
  title: 'Contact — STR Cleaning Crew',
  description:
    'Call, email or send a message to STR Cleaning Crew about short-term rental or house cleaning in Orange County and the South Bay.',
  alternates: { canonical: '/contact' },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
