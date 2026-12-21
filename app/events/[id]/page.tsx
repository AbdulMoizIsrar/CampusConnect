import events from "@/data/events.json";
import {notFound} from "next/navigation";
import Link from "next/link";

export default async function Detail({params}: {params: Promise<{id:string}>}) {
  const {id} = await params;
  const event = events.find(item=>item.id===id);
  if (!event) notFound();
  return <article className={event.category}>
    <small>{event.category}</small><h1>{event.title}</h1>
    <strong>{event.date} 2027 · {event.time} PKT · {event.venue}</strong>
    <p>{event.description}</p><Link href="/events">← All events</Link>
  </article>;
}
