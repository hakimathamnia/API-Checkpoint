import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import UserCard from "./components/UserCard";
import UserCardSkeleton from "./components/UserCardSkeleton";
import Toolbar from "./components/Toolbar";
import Icon from "./components/Icon";
import { filterUsers, getErrorMessage, sortUsers } from "./utils/userUtils";

export const USERS_URL = "https://jsonplaceholder.typicode.com/users";

const SKELETON_COUNT = 6;

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0); // changing it runs the effect again (retry)
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState("name-asc");

  useEffect(() => {
    // Cancels the request if the component unmounts before the answer
    // (also avoids a double request with React StrictMode in development)
    const controller = new AbortController();

    async function fetchUsers() {
      setStatus("loading");
      setError("");

      try {
        const response = await axios.get(USERS_URL, {
          signal: controller.signal,
          timeout: 10000,
        });
        setListOfUser(response.data);
        setStatus("success");
      } catch (err) {
        if (axios.isCancel(err)) return;
        setError(getErrorMessage(err));
        setStatus("error");
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, [reloadKey]);

  // Recomputed only when the users, the search or the sort change
  const visibleUsers = useMemo(
    () => sortUsers(filterUsers(listOfUser, query), sortKey),
    [listOfUser, query, sortKey]
  );

  if (status === "error") {
    return (
      <div className="state state--error" role="alert">
        <Icon name="alert" size={32} />
        <h2>Could not load the users</h2>
        <p>{error}</p>
        <button type="button" className="button" onClick={() => setReloadKey((key) => key + 1)}>
          Try again
        </button>
      </div>
    );
  }

  const isLoading = status === "loading";

  return (
    <section className="user-list" aria-busy={isLoading}>
      <Toolbar
        query={query}
        onQueryChange={setQuery}
        sortKey={sortKey}
        onSortChange={setSortKey}
        disabled={isLoading}
      />

      <p className="results-count" aria-live="polite">
        {isLoading
          ? "Loading users..."
          : `${visibleUsers.length} of ${listOfUser.length} users`}
      </p>

      {!isLoading && visibleUsers.length === 0 ? (
        <div className="state">
          <h2>No user matches “{query}”</h2>
          <button type="button" className="button button--ghost" onClick={() => setQuery("")}>
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid">
          {isLoading
            ? Array.from({ length: SKELETON_COUNT }, (_, i) => <UserCardSkeleton key={i} />)
            : visibleUsers.map((user) => <UserCard key={user.id} user={user} />)}
        </div>
      )}
    </section>
  );
}
