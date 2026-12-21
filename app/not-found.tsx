import Link from "next/link";
export default function Missing() {
  return <article className="Arts"><small>404</small><h1>Page not found</h1>
    <Link href="/events">Browse available events →</Link></article>;
}
