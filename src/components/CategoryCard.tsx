interface CategoryCardProps {
  name: string;
  icon: string;
}

function CategoryCard({
  name,
  icon,
}: CategoryCardProps) {
  return (
    <button className="category-card">
      <span>{icon}</span>
      <strong>{name}</strong>
    </button>
  );
}

export default CategoryCard;