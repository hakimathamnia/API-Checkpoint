// Grey placeholder with the shape of a card, shown while the data loads
export default function UserCardSkeleton() {
  return (
    <div className="user-card skeleton" aria-hidden="true">
      <div className="user-card__header">
        <div className="avatar skeleton__block" />
        <div className="user-card__identity">
          <div className="skeleton__line skeleton__line--title" />
          <div className="skeleton__line skeleton__line--short" />
        </div>
      </div>
      <div className="skeleton__line" />
      <div className="skeleton__line" />
      <div className="skeleton__line skeleton__line--short" />
      <div className="skeleton__line" />
    </div>
  );
}
