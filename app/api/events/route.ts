import events from "@/data/events.json";
export function GET() {
  return Response.json({year:2027,timezone:"Asia/Karachi",events});
}
