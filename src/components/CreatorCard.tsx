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

      <button className="follow-button">
        Follow
      </button>
    </article>
  );
}

export default CreatorCard;