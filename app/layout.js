import './globals.css'

export const metadata = {
  title: 'GaudianLabs',
  description: 'GaudianLabs is a Web3 solutions partner for global growth and execution.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
