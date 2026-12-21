import Link from "next/link";
export default function About() {
  return <article className="Science"><small>ABOUT CAMPUSCONNECT</small>
    <h1>Plan your January</h1>
    <p>Browse workshops, performances and outdoor activities. Search by event name or venue, then open a listing for timings and what to bring.</p>
    <p>This student demo uses fictional events and venues. All times are in Pakistan Standard Time.</p>
    <Link href="/events">See the calendar →</Link>
  </article>;
}
