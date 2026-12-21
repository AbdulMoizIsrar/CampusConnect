import events from "@/data/events.json";
import Explorer from "@/components/Explorer";

export default function Events() {
  return <><small>JANUARY 2027 / PKT</small><h1>All events</h1><Explorer items={events}/></>;
}
