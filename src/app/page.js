
'use client';

import { useGetUsersQuery } from '../features/users/usersApi';
import Link from 'next/link';

export default function HomePage() {
  const { data: users, error, isLoading } = useGetUsersQuery();

  if (isLoading) return <p>Loading users…</p>;
  if (error) return <p>Error fetching users</p>;

  return (
    <main style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Users List</h1>
        <Link href="/users">
          <button style={{
            backgroundColor: '#0070f3',
            color: 'white',
            padding: '0.75rem 1.5rem',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}>
            Add New User
          </button>
        </Link>
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        {users.map((user) => (
          <div key={user.id} style={{
            padding: '1rem',
            border: '1px solid #ddd',
            borderRadius: '5px',
            backgroundColor: '#f9f9f9'
          }}>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Website: {user.website}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
