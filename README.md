# API Checkpoint: User Directory

A React app that consumes the [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) API and displays the list of users. The data is fetched with **axios** inside a **useEffect** hook and stored in the `listOfUser` state with **useState**.

**Live demo:** https://hakimathamnia.github.io/API-Checkpoint/

GOMYCODE checkpoint: Advanced Back End Development, API.

## Checkpoint requirements

| Requirement | Where |
|-------------|-------|
| Project created with create-react-app | `react-scripts` setup |
| `UserList.js` in the `src` folder | [src/UserList.js](src/UserList.js) |
| axios installed | `package.json` |
| Users from the JSONPlaceholder API | `USERS_URL` in `UserList.js` |
| axios GET inside `useEffect` | `UserList.js` |
| Data saved in the `listOfUser` state with `useState` | `UserList.js` |
| `listOfUser` mapped to display the users | `visibleUsers.map(...)` |
| Styled app | `App.css`, `index.css` |

## Features

- One card per user: avatar with initials, name, username, email, phone, website, city with a map link, company and catchphrase
- Live search on name, username, email, company and city (accents ignored)
- Sort by name (A-Z / Z-A), company or city
- Skeleton cards while loading, a result counter, an empty state when nothing matches
- Clear error message (timeout, server error, no connection) with a **Try again** button
- Responsive grid, automatic dark mode (`prefers-color-scheme`), reduced motion support
- Accessible: labels, `aria-live` counter, `aria-busy`, `role="alert"`, visible keyboard focus

## How the data is loaded

```js
const [listOfUser, setListOfUser] = useState([]);

useEffect(() => {
  const controller = new AbortController();

  async function fetchUsers() {
    try {
      const response = await axios.get(USERS_URL, { signal: controller.signal, timeout: 10000 });
      setListOfUser(response.data);
    } catch (err) {
      if (axios.isCancel(err)) return;
      // show the error state
    }
  }

  fetchUsers();
  return () => controller.abort();
}, [reloadKey]);
```

A few choices worth noting:

- **Cleanup with `AbortController`**: if the component unmounts before the answer, the request is cancelled and no state is updated on an unmounted component. It also cancels the first request of React StrictMode's double effect in development.
- **Explicit status** (`loading`, `success`, `error`) instead of guessing from an empty array, so "loading" and "no users" are never confused.
- **Retry** by changing `reloadKey`, which is a dependency of the effect: the same code path runs again, nothing is duplicated.
- **Derived data with `useMemo`**: the search and sort produce `visibleUsers` from `listOfUser`. The fetched data is never modified, so clearing the search gives back the full list without a new request.
- **Pure helpers** (`src/utils/userUtils.js`) for filtering, sorting, initials, links and error messages, tested separately from the UI.

## Getting started

```bash
git clone https://github.com/hakimathamnia/API-Checkpoint.git
cd API-Checkpoint
npm install
npm start          # http://localhost:3000
```

| Script | Description |
|--------|-------------|
| `npm start` | Development server |
| `npm test` | Tests in watch mode |
| `npm run build` | Production build in `build/` |
| `npm run deploy` | Builds and publishes the app to GitHub Pages |

## Tests

20 tests with Jest and React Testing Library. axios is mocked with `jest.spyOn`, so the tests never call the real API.

- `src/UserList.test.js`: loading then display, the request URL and abort signal, search, empty state, sort, error and retry, abort on unmount
- `src/utils/userUtils.test.js`: every helper

```bash
npm test -- --watchAll=false
```

## Project structure

```
src/
  UserList.js                fetches the users (axios + useEffect + useState) and renders the list
  App.js                     page layout
  components/
    UserCard.js              one user
    UserCardSkeleton.js      placeholder while loading
    Toolbar.js               search field and sort select
    Icon.js                  inline SVG icons
  utils/
    userUtils.js             filter, sort, initials, links, error messages
  App.css, index.css         styles and design tokens (light and dark)
```

## Author

Hakim Athamnia, [github.com/hakimathamnia](https://github.com/hakimathamnia)
