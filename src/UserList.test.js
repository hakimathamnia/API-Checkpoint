import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import UserList, { USERS_URL } from "./UserList";

const USERS = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
    address: { street: "Kulas Light", city: "Gwenborough", geo: { lat: "-37.3159", lng: "81.1496" } },
    company: { name: "Romaguera-Crona", catchPhrase: "Multi-layered client-server neural-net" },
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "Shanna@melissa.tv",
    phone: "010-692-6593 x09125",
    website: "anastasia.net",
    address: { street: "Victor Plains", city: "Wisokyburgh", geo: { lat: "-43.9509", lng: "-34.4618" } },
    company: { name: "Deckow-Crist", catchPhrase: "Proactive didactic contingency" },
  },
];

let getSpy;

beforeEach(() => {
  getSpy = jest.spyOn(axios, "get");
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("shows a loading state, then the list of users", async () => {
  getSpy.mockResolvedValueOnce({ data: USERS });
  render(<UserList />);

  expect(screen.getByText(/loading users/i)).toBeInTheDocument();

  expect(await screen.findByRole("heading", { name: "Leanne Graham" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Ervin Howell" })).toBeInTheDocument();
  expect(screen.getByText("2 of 2 users")).toBeInTheDocument();
});

test("calls the JSONPlaceholder users endpoint once, with an abort signal", async () => {
  getSpy.mockResolvedValueOnce({ data: USERS });
  render(<UserList />);
  await screen.findByRole("heading", { name: "Leanne Graham" });

  expect(getSpy).toHaveBeenCalledTimes(1);
  expect(getSpy).toHaveBeenCalledWith(
    USERS_URL,
    expect.objectContaining({ signal: expect.any(AbortSignal) })
  );
});

test("filters the users while typing in the search field", async () => {
  getSpy.mockResolvedValueOnce({ data: USERS });
  render(<UserList />);
  await screen.findByRole("heading", { name: "Leanne Graham" });

  userEvent.type(screen.getByLabelText(/search users/i), "deckow");

  expect(screen.queryByRole("heading", { name: "Leanne Graham" })).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Ervin Howell" })).toBeInTheDocument();
  expect(screen.getByText("1 of 2 users")).toBeInTheDocument();
});

test("shows an empty state when nothing matches, and can clear the search", async () => {
  getSpy.mockResolvedValueOnce({ data: USERS });
  render(<UserList />);
  await screen.findByRole("heading", { name: "Leanne Graham" });

  userEvent.type(screen.getByLabelText(/search users/i), "zzz");
  expect(screen.getByText(/no user matches/i)).toBeInTheDocument();

  userEvent.click(screen.getByRole("button", { name: "Clear search" }));
  expect(screen.getByText("2 of 2 users")).toBeInTheDocument();
});

test("sorts the users from Z to A", async () => {
  getSpy.mockResolvedValueOnce({ data: USERS });
  render(<UserList />);
  await screen.findByRole("heading", { name: "Leanne Graham" });

  userEvent.selectOptions(screen.getByRole("combobox"), "name-desc");

  const names = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
  expect(names).toEqual(["Leanne Graham", "Ervin Howell"]);
});

test("shows an error message and loads the users again on retry", async () => {
  getSpy
    .mockRejectedValueOnce({ request: {} }) // network error
    .mockResolvedValueOnce({ data: USERS });
  render(<UserList />);

  const alert = await screen.findByRole("alert");
  expect(within(alert).getByText(/unable to reach the server/i)).toBeInTheDocument();

  userEvent.click(screen.getByRole("button", { name: /try again/i }));

  expect(await screen.findByRole("heading", { name: "Leanne Graham" })).toBeInTheDocument();
  expect(getSpy).toHaveBeenCalledTimes(2);
});

test("aborts the request when the component is unmounted", async () => {
  let signal;
  getSpy.mockImplementationOnce((url, config) => {
    signal = config.signal;
    return new Promise(() => {}); // never resolves
  });

  const { unmount } = render(<UserList />);
  unmount();

  await waitFor(() => expect(signal.aborted).toBe(true));
});
