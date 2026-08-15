import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Star, UserPlus, Check, CalendarDays } from "lucide-react";

interface CreatorCardProps {
  name: string;
  followers: string;
  image: string;
  category?: string;
  rating?: string;
  verified?: boolean;
}

function CreatorCard({
  name,
  followers,
  image,
  category = "Creator",
  rating = "4.9",
  verified = true,
}: CreatorCardProps) {
  const navigate = useNavigate();
  const [following, setFollowing] = useState(false);

  return (
    <article className="creator-card">
      <div className="creator-avatar-container">
        <div className="creator-avatar">
          <img src={image} alt={name} loading="lazy" />
        </div>
        {verified && (
          <span className="creator-verified-badge" title="Verified Creator">
            <CheckCircle2 size={13} fill="#10b981" color="#fff" />
          </span>
        )}
      </div>

      <div className="creator-card-info-block">
        <h3 className="creator-name">{name}</h3>
        <span className="creator-category-badge">{category}</span>

        <div className="creator-metrics-row">
          <span className="creator-followers-count">{followers} fans</span>
          <span className="creator-dot-divider">•</span>
          <span className="creator-rating-val">
            <Star size={12} fill="#fbbf24" color="#fbbf24" /> {rating}
          </span>
        </div>
      </div>

      <div className="creator-card-actions">
        <button
          className={`creator-follow-btn ${following ? "following" : ""}`}
          type="button"
          onClick={() => setFollowing(!following)}
        >
          {following ? (
            <>
              <Check size={14} /> Following
            </>
          ) : (
            <>
              <UserPlus size={14} /> Follow
            </>
          )}
        </button>

        <button
          className="creator-booking-btn"
          type="button"
          onClick={() => navigate(`/book-for-event?search=${encodeURIComponent(name)}`)}
        >
          <CalendarDays size={14} /> Book Event
        </button>
      </div>
    </article>
  );
}

export default CreatorCard;