import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import LiveCard from "../components/LiveCard";
import CategoryCard from "../components/CategoryCard";
import CreatorCard from "../components/CreatorCard";
import BecomeCreatorModal from "../components/BecomeCreatorModal";
import Footer from "../components/Footer";

const liveCreators = [
  {
    name: "Anjali Dance",
    category: "Dance",
    viewers: "2.4K",
    image:
      "https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Ravi Music",
    category: "Bhojpuri Music",
    viewers: "1.8K",
    image:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Riya Entertainment",
    category: "Entertainment",
    viewers: "956",
    image:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Vikas Live",
    category: "Comedy",
    viewers: "724",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
  },
];

const categories = [
  {
    name: "Dance",
    icon: "💃",
    count: "45+ Dancers",
    badge: "Popular",
  },
  {
    name: "Bhojpuri Music",
    icon: "🎵",
    count: "80+ Vocalists",
    badge: "Trending",
  },
  {
    name: "Singing",
    icon: "🎤",
    count: "60+ Folk Artists",
  },
  {
    name: "Comedy",
    icon: "😂",
    count: "30+ Hasya Kavi",
  },
  {
    name: "Entertainment",
    icon: "🎭",
    count: "25+ Anchors",
  },
  {
    name: "Trending Live",
    icon: "🔥",
    count: "Live Streamers",
    badge: "Hot",
  },
  {
    name: "Book for Event",
    icon: "📅",
    count: "Weddings & Shows",
    badge: "VIP",
  },
];

const creators = [
  {
    name: "Anjali Dance",
    category: "Folk & Sangeet",
    followers: "128K",
    rating: "4.9",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Ravi Music",
    category: "Bhojpuri Singer",
    followers: "96K",
    rating: "4.8",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Riya Live",
    category: "Celebrity Host",
    followers: "85K",
    rating: "4.9",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Vikas Live",
    category: "Hasya & Mimicry",
    followers: "72K",
    rating: "4.7",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
  },
];

function Home() {
  const navigate = useNavigate();
  const [isCreatorModalOpen, setIsCreatorModalOpen] = useState(false);

  const handleCategoryClick = (categoryName: string) => {
    if (categoryName === "Book for Event") {
      navigate("/book-for-event");
    } else {
      navigate(`/book-for-event?category=${encodeURIComponent(categoryName)}`);
    }
  };

  return (
    <div className="app">
      <Header />

      <main>
        {/* =========================
            HERO
        ========================== */}
        <section className="hero">
          <div className="hero-content">
            <div className="live-pill">
              <span className="pulse" />
              LIVE ENTERTAINMENT
            </div>

            <h1>
              Watch.
              <br />
              Connect.
              <br />
              <strong>Support Creators.</strong>
            </h1>

            <p>
              Discover live entertainment, connect with your
              favourite creators and experience amazing
              performances from across the community.
            </p>

            <div className="hero-buttons">
              <button
                type="button"
                className="primary-button"
                onClick={() => navigate("/live")}
              >
                Explore Live
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => setIsCreatorModalOpen(true)}
              >
                Become a Creator
              </button>
            </div>
          </div>

          <div className="hero-live-card">
            <div className="hero-image">
              <img
                src={liveCreators[0].image}
                alt={liveCreators[0].name}
              />

              <div className="hero-live-badge">
                <span className="pulse" />
                LIVE
              </div>

              <div className="hero-viewers">
                👥 2.4K watching
              </div>
            </div>

            <div className="hero-card-info">
              <div>
                <h3>{liveCreators[0].name}</h3>
                <p>{liveCreators[0].category}</p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================
            LIVE NOW
        ========================== */}
        <section className="section">
          <div className="section-heading">
            <div>
              <div className="heading-title">
                <span className="red-dot" />
                Live Now
              </div>

              <p>
                Creators who are live right now
              </p>
            </div>

            <button
              type="button"
              className="see-all"
              onClick={() => navigate("/live")}
            >
              See all →
            </button>
          </div>

          <div className="live-grid">
            {liveCreators.map((creator) => (
              <LiveCard
                key={creator.name}
                name={creator.name}
                category={creator.category}
                viewers={creator.viewers}
                image={creator.image}
              />
            ))}
          </div>
        </section>

        {/* =========================
            CATEGORIES
        ========================== */}
        <section className="section">
          <div className="section-heading">
            <div>
              <div className="heading-title">
                <span className="red-dot" />
                Categories
              </div>

              <p>
                Explore entertainment and discover creators
              </p>
            </div>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.name}
                name={category.name}
                icon={category.icon}
                count={category.count}
                badge={category.badge}
                onClick={() => handleCategoryClick(category.name)}
              />
            ))}
          </div>
        </section>

        {/* =========================
            POPULAR CREATORS
        ========================== */}
        <section className="section">
          <div className="section-heading">
            <div>
              <div className="heading-title">
                🔥 Popular Creators
              </div>

              <p>
                Creators people are watching
              </p>
            </div>

            <button
              type="button"
              className="see-all"
              onClick={() => navigate("/creators")}
            >
              See all →
            </button>
          </div>

          <div className="creator-grid">
            {creators.map((creator) => (
              <CreatorCard
                key={creator.name}
                name={creator.name}
                category={creator.category}
                followers={creator.followers}
                rating={creator.rating}
                verified={creator.verified}
                image={creator.image}
              />
            ))}
          </div>
        </section>

        {/* =========================
            BOOK FOR EVENT BANNER
        ========================== */}
        <section className="support-banner">
          <div>
            <span className="support-icon">
              📅
            </span>

            <div>
              <h2>
                Book a Creator for Your Event
              </h2>

              <p>
                Find the right creator for weddings,
                concerts, celebrations and special events.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={() => navigate("/book-for-event")}
          >
            Book for Event
          </button>
        </section>

        {/* =========================
            CREATOR SUPPORT
        ========================== */}
        <section className="support-banner">
          <div>
            <span className="support-icon">
              🎁
            </span>

            <div>
              <h2>
                Support Your Favourite Creators
              </h2>

              <p>
                Enjoy the live. Show your love.
                Support creators directly.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={() => navigate("/live")}
          >
            Explore Live
          </button>
        </section>
      </main>

      <BecomeCreatorModal
        isOpen={isCreatorModalOpen}
        onClose={() => setIsCreatorModalOpen(false)}
      />

      <Footer />
    </div>
  );
}

export default Home;