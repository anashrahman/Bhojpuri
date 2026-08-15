import { useMemo, useState } from "react";
import { CalendarDays, MapPin, Search, Star, X } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

interface Creator {
  id: number;
  name: string;
  category: string;
  rating: string;
  location: string;
  image: string;
  verified: boolean;
  bio: string;
}

const creators: Creator[] = [
  {
    id: 1,
    name: "Anjali Dance",
    category: "Dance",
    rating: "4.9",
    location: "Patna, Bihar",
    image:
      "https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&w=700&q=80",
    verified: true,
    bio: "Professional dancer available for weddings, cultural events and stage performances.",
  },
  {
    id: 2,
    name: "Ravi Music",
    category: "Bhojpuri Music",
    rating: "4.8",
    location: "Siwan, Bihar",
    image:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=700&q=80",
    verified: true,
    bio: "Bhojpuri music artist available for concerts, weddings and private events.",
  },
  {
    id: 3,
    name: "Riya Entertainment",
    category: "Entertainment",
    rating: "4.9",
    location: "Gorakhpur, UP",
    image:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=700&q=80",
    verified: true,
    bio: "Entertainment creator for weddings, celebrations, college events and special occasions.",
  },
  {
    id: 4,
    name: "Vikas Live",
    category: "Comedy",
    rating: "4.7",
    location: "Delhi, India",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=700&q=80",
    verified: true,
    bio: "Comedy and entertainment creator available for live events and celebrations.",
  },
];

function BookForEvent() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedCreator, setSelectedCreator] =
    useState<Creator | null>(null);

  const filteredCreators = useMemo(() => {
    return creators.filter((creator) => {
      const matchesSearch =
        creator.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        creator.category
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        creator.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="app">
      <Header />

      <main className="booking-page">
        <section className="booking-hero">
          <div className="booking-hero-content">
            <span className="booking-eyebrow">
              <CalendarDays size={16} />
              EVENT BOOKING
            </span>

            <h1>
              Book a Creator
              <br />
              <strong>For Your Event.</strong>
            </h1>

            <p>
              Find talented creators for weddings, concerts,
              celebrations, cultural programs and special events.
            </p>
          </div>
        </section>

        <section className="booking-section">
          <div className="booking-heading">
            <div>
              <h2>Book for Event</h2>
              <p>
                Choose a creator and send your event request.
              </p>
            </div>
          </div>

          <div className="booking-filters">
            <div className="booking-search">
              <Search size={19} />

              <input
                type="search"
                placeholder="Search creators or categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="booking-category"
            >
              <option value="All">All Categories</option>
              <option value="Dance">Dance</option>
              <option value="Bhojpuri Music">
                Bhojpuri Music
              </option>
              <option value="Entertainment">
                Entertainment
              </option>
              <option value="Comedy">Comedy</option>
            </select>
          </div>

          <div className="booking-grid">
            {filteredCreators.map((creator) => (
              <article
                className="booking-card"
                key={creator.id}
              >
                <div className="booking-card-image">
                  <img
                    src={creator.image}
                    alt={creator.name}
                  />

                  {creator.verified && (
                    <span className="verified-badge">
                      ✓ Verified
                    </span>
                  )}
                </div>

                <div className="booking-card-content">
                  <div className="creator-name-row">
                    <h3>{creator.name}</h3>

                    <span className="rating">
                      <Star size={14} fill="currentColor" />
                      {creator.rating}
                    </span>
                  </div>

                  <span className="creator-category">
                    {creator.category}
                  </span>

                  <div className="creator-location">
                    <MapPin size={15} />
                    {creator.location}
                  </div>

                  <p>{creator.bio}</p>

                  <button
                    className="booking-button"
                    onClick={() =>
                      setSelectedCreator(creator)
                    }
                  >
                    Book for Event
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredCreators.length === 0 && (
            <div className="no-creators">
              <h3>No creators found</h3>
              <p>
                Try another creator name or category.
              </p>
            </div>
          )}
        </section>
      </main>

      {selectedCreator && (
        <div className="booking-modal-overlay">
          <div className="booking-modal">
            <button
              className="modal-close"
              onClick={() => setSelectedCreator(null)}
              aria-label="Close"
            >
              <X size={21} />
            </button>

            <div className="modal-header">
              <span className="modal-icon">
                <CalendarDays size={22} />
              </span>

              <div>
                <h2>Request Booking</h2>
                <p>
                  Booking request for{" "}
                  <strong>
                    {selectedCreator.name}
                  </strong>
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  "Booking request submitted successfully."
                );
                setSelectedCreator(null);
              }}
            >
              <div className="form-grid">
                <div className="form-field">
                  <label>Your Name</label>
                  <input
                    required
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-field">
                  <label>Contact Number</label>
                  <input
                    required
                    type="tel"
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="form-field">
                  <label>Email</label>
                  <input
                    required
                    type="email"
                    placeholder="Enter email"
                  />
                </div>

                <div className="form-field">
                  <label>Event Type</label>
                  <select required>
                    <option value="">
                      Select event type
                    </option>
                    <option>Wedding</option>
                    <option>Concert</option>
                    <option>Birthday</option>
                    <option>College Event</option>
                    <option>Cultural Event</option>
                    <option>Corporate Event</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Event Date</label>
                  <input required type="date" />
                </div>

                <div className="form-field">
                  <label>Preferred Time</label>
                  <input required type="time" />
                </div>

                <div className="form-field full-width">
                  <label>Event Location</label>
                  <input
                    required
                    placeholder="City / Venue / Location"
                  />
                </div>

                <div className="form-field">
                  <label>Expected Audience</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Approx. audience"
                  />
                </div>

                <div className="form-field">
                  <label>Event Duration</label>
                  <input
                    placeholder="e.g. 2 hours"
                  />
                </div>

                <div className="form-field full-width">
                  <label>Tell us about your event</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us what you are planning..."
                  />
                </div>
              </div>

              <div className="booking-note">
                Your request will be reviewed by our admin
                team. The team will contact you regarding
                availability and further details.
              </div>

              <button
                type="submit"
                className="submit-booking-button"
              >
                Submit Booking Request
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default BookForEvent;