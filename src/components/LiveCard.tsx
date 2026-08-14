import { Users } from "lucide-react";

interface LiveCardProps {
  name: string;
  category: string;
  viewers: string;
  image: string;
}

function LiveCard({
  name,
  category,
  viewers,
  image,
}: LiveCardProps) {
  return (
    <article className="live-card">
      <div className="live-card-image">
        <img src={image} alt={name} />

        <span className="live-badge">
          <span className="pulse" />
          LIVE
        </span>

        <span className="viewer-badge">
          <Users size={13} />
          {viewers}
        </span>
      </div>

      <div className="live-card-content">
        <div className="creator-mini">
          <div className="avatar">
            {name.charAt(0)}
          </div>

          <div>
            <h3>{name}</h3>
            <p>{category}</p>
          </div>
        </div>

        <button className="join-button">
          Join
        </button>
      </div>
    </article>
  );
}

export default LiveCard;