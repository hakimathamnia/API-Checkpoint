import Icon from "./Icon";
import {
  getAvatarHue,
  getInitials,
  toMapUrl,
  toTelLink,
  toWebsiteUrl,
} from "../utils/userUtils";

export default function UserCard({ user }) {
  const { name, username, email, phone, website, address, company } = user;
  const hue = getAvatarHue(user.id);
  const mapUrl = toMapUrl(address?.geo);

  return (
    <article className="user-card" aria-labelledby={`user-${user.id}-name`}>
      <header className="user-card__header">
        <div
          className="avatar"
          style={{ "--avatar-hue": hue }}
          aria-hidden="true"
        >
          {getInitials(name)}
        </div>
        <div className="user-card__identity">
          <h2 id={`user-${user.id}-name`} className="user-card__name">
            {name}
          </h2>
          <p className="user-card__username">@{username}</p>
        </div>
      </header>

      <ul className="user-card__contacts">
        <li>
          <Icon name="mail" />
          <a href={`mailto:${email.toLowerCase()}`}>{email.toLowerCase()}</a>
        </li>
        <li>
          <Icon name="phone" />
          <a href={toTelLink(phone)}>{phone}</a>
        </li>
        <li>
          <Icon name="globe" />
          <a href={toWebsiteUrl(website)} target="_blank" rel="noopener noreferrer">
            {website}
          </a>
        </li>
        <li>
          <Icon name="pin" />
          <span className="address">
            {mapUrl ? (
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" title="Open on the map">
                {address.city}
              </a>
            ) : (
              address?.city
            )}
            <span className="muted">, {address?.street}</span>
          </span>
        </li>
      </ul>

      {company && (
        <footer className="user-card__company">
          <Icon name="building" />
          <div>
            <p className="company-name">{company.name}</p>
            <p className="company-phrase">“{company.catchPhrase}”</p>
          </div>
        </footer>
      )}
    </article>
  );
}
