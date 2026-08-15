interface CreatorCardProps {
  name: string;
  followers: string;
  image: string;
}

function CreatorCard({
  name,
  followers,
  image,
}: CreatorCardProps) {
  return (
    <article className="creator-card">
      <div className="creator-avatar">
        <img src={image} alt={name} />
      </div>

      <h3>{name}</h3>

      <p>{followers} followers</p>

      <div className="creator-card-actions">
        <button className="follow-button">
          Follow
        </button>

        <button className="booking-button">
          Book for Event
        </button>
      </div>
    </article>
  );
}

export default CreatorCard;