import UserList from "./UserList";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <p className="app-header__eyebrow">JSONPlaceholder API</p>
          <h1 className="app-header__title">User Directory</h1>
          <p className="app-header__subtitle">
            Users fetched with axios inside a useEffect hook and stored with useState.
          </p>
        </div>
      </header>

      <main className="container">
        <UserList />
      </main>

      <footer className="app-footer">
        <div className="container">
          Built with React and axios by Hakim Athamnia · Data from{" "}
          <a href="https://jsonplaceholder.typicode.com/" target="_blank" rel="noopener noreferrer">
            JSONPlaceholder
          </a>
        </div>
      </footer>
    </div>
  );
}
