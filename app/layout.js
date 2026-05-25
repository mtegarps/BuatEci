import { Playfair_Display, Quicksand } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-quicksand',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

export const metadata = {
  title: 'Buat Eci 🤍 | Cerita Cinta Tegar & Eci',
  description: 'Buat Eci, dibaca pelan-pelan ya... Cerita singkat dari aku (Tegar) khusus buat kamu.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${playfair.variable} ${quicksand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
