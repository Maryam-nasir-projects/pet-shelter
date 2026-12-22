export default function Header({ stats }) {
  return (
    <header>
      <h1>Pet Shelter</h1>
      <p>Total: {stats.total} | Available: {stats.available} | Adopted: {stats.adopted}</p>
    </header>
  );
}
