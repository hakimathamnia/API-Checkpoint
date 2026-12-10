// Pure helpers used by the user list. Kept outside the components so they
// can be tested on their own and reused.

// "Leanne Graham" -> "LG", "Mrs. Dennis Schulist" -> "DS"
export function getInitials(name = "") {
  const words = name
    .replace(/^(mr|mrs|ms|miss|dr)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "?";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

// Same user always gets the same color
export function getAvatarHue(id = 0) {
  return (id * 47) % 360;
}

// "Sétif" -> "setif", so that a search works with or without accents
export function normalize(text = "") {
  return String(text)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

// Searches in the name, username, email, company and city
export function filterUsers(users, query) {
  const q = normalize(query);
  if (!q) return users;

  return users.filter((user) =>
    [user.name, user.username, user.email, user.company?.name, user.address?.city]
      .some((field) => normalize(field).includes(q))
  );
}

export const SORT_OPTIONS = {
  "name-asc": { label: "Name (A-Z)", getValue: (u) => u.name, direction: 1 },
  "name-desc": { label: "Name (Z-A)", getValue: (u) => u.name, direction: -1 },
  company: { label: "Company", getValue: (u) => u.company?.name ?? "", direction: 1 },
  city: { label: "City", getValue: (u) => u.address?.city ?? "", direction: 1 },
};

// Returns a new array: the state array is never mutated
export function sortUsers(users, sortKey = "name-asc") {
  const option = SORT_OPTIONS[sortKey] ?? SORT_OPTIONS["name-asc"];
  return [...users].sort(
    (a, b) => option.getValue(a).localeCompare(option.getValue(b)) * option.direction
  );
}

// "1-770-736-8031 x56442" -> "tel:17707368031" (the extension is not dialable)
export function toTelLink(phone = "") {
  const number = phone.split(/\s*x/i)[0].replace(/[^\d+]/g, "");
  return number ? `tel:${number}` : "";
}

// "hildegard.org" -> "https://hildegard.org"
export function toWebsiteUrl(website = "") {
  if (!website) return "";
  return /^https?:\/\//i.test(website) ? website : `https://${website}`;
}

export function toMapUrl(geo) {
  if (!geo?.lat || !geo?.lng) return "";
  return `https://www.openstreetmap.org/?mlat=${geo.lat}&mlon=${geo.lng}#map=6/${geo.lat}/${geo.lng}`;
}

// Turns an axios error into a message a user can understand
export function getErrorMessage(error) {
  if (error?.code === "ECONNABORTED") {
    return "The server took too long to answer. Please try again.";
  }
  if (error?.response) {
    return `The server answered with an error (${error.response.status}). Please try again later.`;
  }
  if (error?.request) {
    return "Unable to reach the server. Check your internet connection.";
  }
  return "Something went wrong while loading the users.";
}
