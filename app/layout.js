import './globals.css';

export const metadata = {
  title: '5 Minute Quick Chicken Karahi Recipe',
  description: 'Beginners friendly Shadiyon Wala Zaaiqa chicken karahi made in 5 minutes.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
