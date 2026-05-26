import './globals.css'

export const metadata = {
  title: 'MiMo Skill Vision',
  description: 'MiMo Skill Vision',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <div className="container">
          <h1>MiMo Skill Vision</h1>
          <p className="sub">AI-powered image understanding and visual analysis capability</p>
          {children}
          <footer>Powered by MiMo AI • Token Grant 100T</footer>
        </div>
      </body>
    </html>
  )
}