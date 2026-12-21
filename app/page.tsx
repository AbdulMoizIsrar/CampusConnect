import Link from "next/link";
import events from "@/data/events.json";
import Cards from "@/components/Cards";

export default function Home() {
  return <>
    <section className="hero">
      <small>JANUARY 2027 &nbsp; / &nbsp; ISLAMABAD</small>
      <h1>After class,<br/>on campus.</h1>
      <Link href="/events" className="button">Explore all events →</Link>
      <div className="art" aria-hidden="true">✳</div>
    </section>
    <h2>Coming up first</h2>
    <Cards items={events.slice(0,3)}/>
  </>;
}
