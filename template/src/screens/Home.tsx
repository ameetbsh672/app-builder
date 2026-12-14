import { useEffect, useState } from 'react';

export default function Home() {
  const [items, setItems] = useState<{ id: number; name: string }[]>();
  useEffect(() => { fetch('/api/items').then(r => r.json()).then(setItems); }, []);
  return <>
    <h1>Home</h1>
    {items?.length === 0 && <p className="muted">Nothing here yet.</p>}
    {items?.map(i => <div className="card row" key={i.id}><span className="grow">{i.name}</span></div>)}
  </>;
}
