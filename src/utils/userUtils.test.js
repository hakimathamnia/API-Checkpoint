import {
  filterUsers,
  getErrorMessage,
  getInitials,
  normalize,
  sortUsers,
  toMapUrl,
  toTelLink,
  toWebsiteUrl,
} from "./userUtils";

const users = [
  { id: 1, name: "Leanne Graham", username: "Bret", email: "a@b.c", company: { name: "Romaguera" }, address: { city: "Gwenborough" } },
  { id: 2, name: "Ervin Howell", username: "Antonette", email: "d@e.f", company: { name: "Deckow" }, address: { city: "Sétif" } },
  { id: 3, name: "Clementine Bauch", username: "Samantha", email: "g@h.i", company: { name: "Keebler" }, address: { city: "McKenziehaven" } },
];

describe("getInitials", () => {
  test.each([
    ["Leanne Graham", "LG"],
    ["Mrs. Dennis Schulist", "DS"],
    ["Clementine", "C"],
    ["", "?"],
  ])("%s -> %s", (name, expected) => {
    expect(getInitials(name)).toBe(expected);
  });
});

test("normalize removes accents and case", () => {
  expect(normalize("  SÉTIF ")).toBe("setif");
});

describe("filterUsers", () => {
  test("returns every user for an empty query", () => {
    expect(filterUsers(users, "  ")).toBe(users);
  });

  test("matches name, username, company and city", () => {
    expect(filterUsers(users, "graham").map((u) => u.id)).toEqual([1]);
    expect(filterUsers(users, "samantha").map((u) => u.id)).toEqual([3]);
    expect(filterUsers(users, "deckow").map((u) => u.id)).toEqual([2]);
    expect(filterUsers(users, "setif").map((u) => u.id)).toEqual([2]);
  });
});

describe("sortUsers", () => {
  test("sorts by name in both directions without mutating the input", () => {
    const copy = [...users];
    expect(sortUsers(users, "name-asc").map((u) => u.id)).toEqual([3, 2, 1]);
    expect(sortUsers(users, "name-desc").map((u) => u.id)).toEqual([1, 2, 3]);
    expect(users).toEqual(copy);
  });

  test("sorts by company and falls back to name for an unknown key", () => {
    expect(sortUsers(users, "company").map((u) => u.id)).toEqual([2, 3, 1]);
    expect(sortUsers(users, "unknown").map((u) => u.id)).toEqual([3, 2, 1]);
  });
});

test("toTelLink keeps the number without the extension", () => {
  expect(toTelLink("1-770-736-8031 x56442")).toBe("tel:17707368031");
  expect(toTelLink("")).toBe("");
});

test("toWebsiteUrl adds the protocol only when missing", () => {
  expect(toWebsiteUrl("hildegard.org")).toBe("https://hildegard.org");
  expect(toWebsiteUrl("http://site.com")).toBe("http://site.com");
});

test("toMapUrl builds an OpenStreetMap link", () => {
  expect(toMapUrl({ lat: "1", lng: "2" })).toContain("mlat=1&mlon=2");
  expect(toMapUrl(undefined)).toBe("");
});

test("getErrorMessage explains each kind of axios error", () => {
  expect(getErrorMessage({ code: "ECONNABORTED" })).toMatch(/too long/);
  expect(getErrorMessage({ response: { status: 500 } })).toMatch(/500/);
  expect(getErrorMessage({ request: {} })).toMatch(/internet connection/);
  expect(getErrorMessage(new Error("x"))).toMatch(/something went wrong/i);
});
