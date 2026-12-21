import Link from "next/link";
import "./globals.css";

export const metadata = { title: "CampusConnect | Student events" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <header><Link className="brand" href="/"><b>✳</b> CampusConnect</Link>
      <nav><Link href="/">Home</Link><Link href="/events">Events</Link><Link href="/about">About</Link></nav>
    </header>
    <main>{children}</main>
    <footer><span>Abdul Moiz Israr · SP24-BCS-002 · BCS-6A</span>
      <span>{process.env.CAMPUS_NAME?.trim() || "COMSATS University Islamabad"} · Demo</span>
    </footer>
  </body></html>;
}
