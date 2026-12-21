import Link from "next/link";
import type events from "@/data/events.json";

export default function Cards({items}: {items: typeof events}) {
  return <div className="grid">{items.map(e =>
    <Link key={e.id} href={"/events/"+e.id} className={"card "+e.category}>
      <small>{e.category} <span>↗</span></small>
      <h3>{e.title}</h3>
      <strong>{e.date} · {e.time}</strong>
      <div>{e.venue}</div>
    </Link>)}</div>;
}
