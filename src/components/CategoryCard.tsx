import { ChevronRight } from "lucide-react";

interface CategoryCardProps {
  name: string;
  icon: string;
  count?: string;
  badge?: string;
  gradient?: string;
  onClick?: () => void;
}

function CategoryCard({
  name,
  icon,
  count,
  badge,
  gradient,
  onClick,
}: CategoryCardProps) {
  return (
    <button
      type="button"
      className="category-card"
      onClick={onClick}
      style={{
        background: gradient || undefined,
      }}
    >
      {badge && <span className="category-card-badge">{badge}</span>}

      <div className="category-icon-wrapper">
        <span className="category-icon-symbol">{icon}</span>
      </div>

      <div className="category-card-info">
        <strong className="category-name">{name}</strong>
        {count && <span className="category-count">{count}</span>}
      </div>

      <div className="category-hover-arrow">
        <ChevronRight size={16} />
      </div>
    </button>
  );
}

export default CategoryCard;