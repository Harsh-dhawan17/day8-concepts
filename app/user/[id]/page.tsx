"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function UserPage() {
  const params = useParams();
  const id = params?.id;

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    async function loadUser() {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!res.ok) throw new Error("Failed to fetch user");
        const data = await res.json();
        setUser(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <h2 style={{ background: "#ccc", height: 24, width: 150, marginBottom: 10 }}></h2>
        <p style={{ background: "#eee", height: 16, width: "100%", marginBottom: 6 }}></p>
        <p style={{ background: "#eee", height: 16, width: "80%", marginBottom: 6 }}></p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 20 }}>
        <h1>User page crashed</h1>
        <p>{error}</p>
        <button onClick={() => { setLoading(true); setError(null); }}>Retry</button>
      </div>
    );
  }

  if (!user) {
    return <div style={{ padding: 20 }}><h2>User not found</h2></div>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>User Details</h1>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}
