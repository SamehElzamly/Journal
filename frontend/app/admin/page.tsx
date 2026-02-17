export default function AdminPage() {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Welcome 👋</p>

      <ul>
        <li>
          <a href="/admin/articles">📰 Manage Articles</a>
        </li>
        <li>
          <a href="/admin/articles/new">➕ Add Article</a>
        </li>
      </ul>
    </div>
  );
}
