"use client";
import {useState} from "react";
import type events from "@/data/events.json";
import Cards from "./Cards";

export default function Explorer({items}: {items: typeof events}) {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("All");
  const results = items.filter(e => (category==="All" || e.category===category)
    && (e.title+" "+e.venue).toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <div className="filters">
      <input type="search" aria-label="Search by title or venue" placeholder="Search by title or venue" value={query} onChange={e=>setQuery(e.target.value)}/>
      {["All",...new Set(items.map(e=>e.category))].map(c=>
        <button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}
    </div>
    <p role="status">{results.length} {results.length===1?"event":"events"} found</p>
    {results.length ? <Cards items={results}/> :
      <button onClick={()=>{setQuery("");setCategory("All")}}>Clear filters</button>}
  </>;
}
