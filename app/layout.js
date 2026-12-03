import './globals.css';
export const metadata = { title: 'Sidelyn', description: 'Follow every player that matters' };
export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}</body></html>);
}
