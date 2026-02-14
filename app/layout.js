export const metadata = {
  title: 'キャリアアップ助成金管理システム',
  description: 'キャリアアップ助成金（正社員転換コース）の管理を効率化',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  )
}
