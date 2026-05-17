export const metadata = {
  title: 'Kalwar Milan',
  description: 'Kalwar Matrimonial Platform'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{margin:0,fontFamily:'Arial'}}>
        {children}
      </body>
    </html>
  )
}
