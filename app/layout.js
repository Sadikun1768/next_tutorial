import "./globals.css";
import { Roboto } from 'next/font/google'
import Link from "next/link";
 
const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

export const metadata = {
  title: 'Home Page',
  description: 'This is my website',
}


export default function RootLayout({ children }) {
  return (
    <html lang="en" className={roboto.className}>
      <body>
        <nav className="flex items-center justify-center font-sans dark:bg-black m-7">
          <ul className="flex gap-4">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/products">Products</Link>
            </li>
            <li>
              <Link href="/posts">Posts</Link>
            </li>
          </ul>
        </nav>

        <main className="p-6"> {children}</main>
       
      </body>
    </html>
  );
}
