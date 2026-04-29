import './globals.css'

export const metadata = {
  title: 'MadamJoyce',
  description: 'Exclusive access.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
