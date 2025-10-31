export const metadata = {
  title: 'Motivational Quote Generator',
  description: 'Generate motivational quotes by theme using OpenAI',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        minHeight: '100%',
        background: '#0b0b10',
        color: '#e9eef5',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, Noto Sans, Ubuntu, Cantarell, Helvetica Neue, sans-serif',
      }}>
        {children}
      </body>
    </html>
  );
}


