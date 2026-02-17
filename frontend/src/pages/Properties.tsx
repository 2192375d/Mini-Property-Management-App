import { useState, useEffect } from "react"
import { Link } from "react-router";

type Property = {
  id: string;
  name: string,
  address: string
}

export default function Properties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("http://127.0.0.1:4000/properties");
        const data = await res.json();
        setProperties(data);
      } catch {
        setError("Failed to load properties");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [])

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <>
      <div>
        <h2>Properties</h2>
        {properties.length === 0 ? (
          <p>No properties yet.</p>
        ) : (
          <ul>
            {properties.map((p) => (
              <li key={p.id}>
                <Link to={`/properties/${p.id}/units`}>
                  {p.name}
                </Link>, address: {p.address}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
