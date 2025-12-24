import { useState } from "react";
import { products } from "../data";

export default function Search() {
  const [query, setQuery] = useState("");

  return (
    <div className="static-page">
    <input className="search-box"/>
      <input onChange={e => setQuery(e.target.value)} placeholder="Search..." />
      {products
        .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
        .map(p => <p key={p.id}>{p.name}</p>)}
    </div>
  );
}
