import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Search,
  Star,
  X,
  ShieldCheck,
  Zap,
  Users,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Award,
  PhoneCall,
  Heart,
  SlidersHorizontal,
  Clock,
  Music,
  ArrowRight,
  Info,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

interface Creator {
  id: number;
  name: string;
  stageName?: string;
  category: string;
  rating: string;
  reviewsCount: number;
  location: string;
  city: string;
  image: string;
  verified: boolean;
  featured?: boolean;
  priceRange: string;
  minPrice: number;
  eventsDone: number;
  bio: string;
  tags: string[];
  eventTypes: string[];
  languages: string[];
  teamSize: string;
  sampleHits: string[];
}

const creatorsData: Creator[] = [
  {
    id: 1,
    name: "Anjali Singh",
    stageName: "Anjali Dance",
    category: "Dance",
    rating: "4.9",
    reviewsCount: 142,
    location: "Patna, Bihar",
    city: "Patna",
    image: "https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&w=800&q=80",
    verified: true,
    featured: true,
    priceRange: "₹45,000 - ₹85,000",
    minPrice: 45000,
    eventsDone: 180,
    bio: "Sensational stage performer and folk fusion dancer with electrifying choreography for Sangeet, Weddings, and Mega Cultural Mahotsavs.",
    tags: ["Folk Fusion", "Stage Fire", "Wedding Sangeet", "Viral Choreography"],
    eventTypes: ["Wedding", "Concert", "Cultural Event", "College Event"],
    languages: ["Bhojpuri", "Hindi"],
    teamSize: "4 - 8 Backup Dancers",
    sampleHits: ["Lollypop Lagelu Remix", "Raja Ji Bahe Lalanwa", "Dhamaka Sangeet Medley"],
  },
  {
    id: 2,
    name: "Ravi Ranjan",
    stageName: "Ravi Music",
    category: "Bhojpuri Music",
    rating: "4.8",
    reviewsCount: 98,
    location: "Siwan, Bihar",
    city: "Siwan",
    image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=80",
    verified: true,
    featured: true,
    priceRange: "₹60,000 - ₹1,20,000",
    minPrice: 60000,
    eventsDone: 210,
    bio: "Powerhouse Bhojpuri folk and contemporary vocalist with full live orchestra band. Specialized in grand concert nights and energetic baarat shows.",
    tags: ["Live Band", "Folk Maestro", "Stage Concerts", "High Energy"],
    eventTypes: ["Concert", "Wedding", "Cultural Event"],
    languages: ["Bhojpuri", "Hindi", "Maithili"],
    teamSize: "6-Piece Live Orchestra",
    sampleHits: ["Gor Kiriya", "Pahila Milan", "Bhojpuri Lok Rang"],
  },
  {
    id: 3,
    name: "Riya Sen",
    stageName: "Riya Entertainment",
    category: "Entertainment",
    rating: "4.9",
    reviewsCount: 215,
    location: "Gorakhpur, UP",
    city: "Gorakhpur",
    image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=800&q=80",
    verified: true,
    featured: false,
    priceRange: "₹35,000 - ₹70,000",
    minPrice: 35000,
    eventsDone: 145,
    bio: "Charming stage anchor, celebrity host, and entertainment performer known for keeping VIP audiences completely captivated throughout the night.",
    tags: ["Celebrity Anchor", "Crowd Engagement", "Corporate & Weddings"],
    eventTypes: ["Wedding", "Corporate Event", "Birthday", "College Event"],
    languages: ["Bhojpuri", "Hindi", "English"],
    teamSize: "Anchor + Technical Assistant",
    sampleHits: ["Interactive Couple Games", "Bhojpuri Quiz Night", "Grand Stage Hosting"],
  },
  {
    id: 4,
    name: "Vikas Tiwari",
    stageName: "Vikas Live",
    category: "Comedy",
    rating: "4.7",
    reviewsCount: 86,
    location: "Delhi NCR / Ara",
    city: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80",
    verified: true,
    featured: false,
    priceRange: "₹30,000 - ₹60,000",
    minPrice: 30000,
    eventsDone: 95,
    bio: "Stand-up comedian, Bhojpuri hasya kavi, and mimicry artist bringing clean, family-friendly laughter and hilarious rural-urban humor.",
    tags: ["Hasya Kavi", "Mimicry", "Family Clean Comedy", "Standup"],
    eventTypes: ["Corporate Event", "Cultural Event", "Birthday", "College Event"],
    languages: ["Bhojpuri", "Hindi"],
    teamSize: "Solo + Sound Technician",
    sampleHits: ["Desi Bihari in Metro", "Bhojpuri Shaadi Funny Roast", "Classic Politician Mimicry"],
  },
  {
    id: 5,
    name: "Pooja Pandey",
    stageName: "Pooja Lokgeet",
    category: "Bhojpuri Music",
    rating: "5.0",
    reviewsCount: 178,
    location: "Varanasi, UP",
    city: "Varanasi",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    verified: true,
    featured: true,
    priceRange: "₹50,000 - ₹95,000",
    minPrice: 50000,
    eventsDone: 260,
    bio: "Renowned traditional folk artist and Chhath Geet exponent with soul-stirring vocals. Honored at UP and Bihar state cultural fests.",
    tags: ["Chhath Geet", "Sohar & Vivah Geet", "Traditional Pure Folk"],
    eventTypes: ["Wedding", "Cultural Event", "Concert"],
    languages: ["Bhojpuri", "Maithili", "Magahi", "Hindi"],
    teamSize: "Harmonium, Dholak & Flute Trio",
    sampleHits: ["Kaanch Hi Baans Ke Bahangiya", "Koyal Bin Balamwa", "Haldi Lagan Vivah Geet"],
  },
  {
    id: 6,
    name: "Bittu Sharma",
    stageName: "DJ Bittu Remix",
    category: "DJ & Band",
    rating: "4.8",
    reviewsCount: 112,
    location: "Patna, Bihar",
    city: "Patna",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80",
    verified: true,
    featured: false,
    priceRange: "₹25,000 - ₹55,000",
    minPrice: 25000,
    eventsDone: 190,
    bio: "Top club & wedding DJ with customized Bhojpuri electronic drops, high-bass mixes, and accompanying live Punjabi Dhol percussionist.",
    tags: ["High Bass Drops", "Live Dhol Fusion", "Barat Specialist"],
    eventTypes: ["Wedding", "Birthday", "College Event"],
    languages: ["Bhojpuri", "Hindi", "Punjabi"],
    teamSize: "DJ + Live Dhol Master",
    sampleHits: ["Bhojpuri EDM Mashup 2026", "Non-stop Barat Bass Blast", "Sangeet Dance Beats"],
  },
  {
    id: 7,
    name: "Suraj Kumar & Troupe",
    stageName: "Khesari Grooves Troupe",
    category: "Dance",
    rating: "4.9",
    reviewsCount: 64,
    location: "Lucknow, UP",
    city: "Lucknow",
    image: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=800&q=80",
    verified: true,
    featured: false,
    priceRange: "₹75,000 - ₹1,50,000",
    minPrice: 75000,
    eventsDone: 80,
    bio: "Grand synchronized stage dance troupe of 10 professional performers with pyro effects, traditional costumes, and cinematic Bhojpuri themes.",
    tags: ["10-Member Troupe", "Costume Changes", "Grand Stage Entrance"],
    eventTypes: ["Concert", "Cultural Event", "Wedding"],
    languages: ["Bhojpuri", "Hindi"],
    teamSize: "10 Dancers + Choreographer",
    sampleHits: ["Grand Entry Theme", "Navratri Folk Extravaganza", "Cinematic Medley"],
  },
  {
    id: 8,
    name: "Manoj Premi",
    stageName: "Manoj Premi Hasya",
    category: "Comedy",
    rating: "4.8",
    reviewsCount: 52,
    location: "Ara, Bihar",
    city: "Ara",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    verified: true,
    featured: false,
    priceRange: "₹20,000 - ₹45,000",
    minPrice: 20000,
    eventsDone: 70,
    bio: "Classic Bhojpuri Hasya Kavi & Shayari artist for cultural nights, anniversary gatherings, and celebratory banquet dinners.",
    tags: ["Hasya Kavi", "Shayari & Gazal", "Bhojpuri Sahitya"],
    eventTypes: ["Cultural Event", "Corporate Event", "Birthday"],
    languages: ["Bhojpuri", "Hindi", "Urdu"],
    teamSize: "Solo Performer",
    sampleHits: ["Kavita Rang Manch", "Bhojpuriya Thath", "Hasi Ke Thahake"],
  },
];

const categoryList = [
  { name: "All", label: "All Talents", icon: "✨" },
  { name: "Dance", label: "Stage & Folk Dance", icon: "💃" },
  { name: "Bhojpuri Music", label: "Folk & Live Singers", icon: "🎵" },
  { name: "Entertainment", label: "Celebrity Anchors", icon: "🎭" },
  { name: "Comedy", label: "Standup & Hasya Kavi", icon: "😂" },
  { name: "DJ & Band", label: "DJ & Live Dhol", icon: "🎧" },
];

const eventTypesList = [
  "All Events",
  "Wedding",
  "Concert",
  "Cultural Event",
  "College Event",
  "Corporate Event",
  "Birthday",
];

const citiesList = [
  "All Cities",
  "Patna",
  "Siwan",
  "Varanasi",
  "Gorakhpur",
  "Lucknow",
  "Delhi NCR",
  "Ara",
];

const faqs = [
  {
    q: "How does the creator booking process work?",
    a: "Select your desired creator, fill in your event details (date, venue, type), and submit a request. Our dedicated booking manager confirms the artist's availability within 4 to 12 hours and prepares a formal contract.",
  },
  {
    q: "Is an advance payment required to lock dates?",
    a: "Yes, standard artist bookings require a 30% advance deposit held securely in escrow to block the artist's calendar. The remainder is released according to milestone stages before and at sound-check on event day.",
  },
  {
    q: "What if the artist cancels due to an unavoidable emergency?",
    a: "We offer 100% money-back guarantee or immediate replacement with an equivalent or higher-tier verified creator from our verified roster.",
  },
  {
    q: "Are travel, sound and accommodation included in the fee?",
    a: "Artist performance fees cover the talent and direct troupe. Local hospitality (hotel, ground transport, stage & PA sound setup) can either be provided by the client or coordinated as an all-inclusive package through our management.",
  },
];

function BookForEvent() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [selectedEventType, setSelectedEventType] = useState("All Events");
  const [sortBy, setSortBy] = useState("recommended");
  const [likedCreators, setLikedCreators] = useState<number[]>([]);

  // Modals state
  const [bookingModalCreator, setBookingModalCreator] = useState<Creator | null>(null);
  const [profileModalCreator, setProfileModalCreator] = useState<Creator | null>(null);
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3>(1);
  const [bookingSuccessRef, setBookingSuccessRef] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  // Form State
  const [formData, setFormData] = useState({
    clientName: "",
    contactNumber: "",
    email: "",
    eventType: "Wedding",
    eventDate: "",
    preferredTime: "19:00",
    eventLocation: "",
    audienceCount: "250",
    durationHours: "3",
    needsSoundAndLights: true,
    needsStageCrew: false,
    specialRequests: "",
  });

  useEffect(() => {
    const q = searchParams.get("search");
    if (q) setSearch(q);
    const cat = searchParams.get("category");
    if (cat) setCategory(cat);
  }, [searchParams]);

  const toggleLike = (id: number) => {
    setLikedCreators((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredCreators = useMemo(() => {
    return creatorsData
      .filter((creator) => {
        const matchesSearch =
          creator.name.toLowerCase().includes(search.toLowerCase()) ||
          (creator.stageName && creator.stageName.toLowerCase().includes(search.toLowerCase())) ||
          creator.category.toLowerCase().includes(search.toLowerCase()) ||
          creator.bio.toLowerCase().includes(search.toLowerCase()) ||
          creator.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

        const matchesCategory = category === "All" || creator.category === category;
        const matchesCity = selectedCity === "All Cities" || creator.city === selectedCity;
        const matchesEventType =
          selectedEventType === "All Events" || creator.eventTypes.includes(selectedEventType);

        return matchesSearch && matchesCategory && matchesCity && matchesEventType;
      })
      .sort((a, b) => {
        if (sortBy === "rating") return parseFloat(b.rating) - parseFloat(a.rating);
        if (sortBy === "priceLow") return a.minPrice - b.minPrice;
        if (sortBy === "priceHigh") return b.minPrice - a.minPrice;
        if (sortBy === "events") return b.eventsDone - a.eventsDone;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [search, category, selectedCity, selectedEventType, sortBy]);

  const handleOpenBooking = (creator: Creator) => {
    setBookingModalCreator(creator);
    setBookingStep(1);
    setBookingSuccessRef(null);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = `DHM-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingSuccessRef(randomId);
  };

  const estimatedBasePrice = bookingModalCreator ? bookingModalCreator.minPrice : 0;
  const soundLightsAddon = formData.needsSoundAndLights ? 15000 : 0;
  const crewAddon = formData.needsStageCrew ? 8000 : 0;
  const totalEstimate = estimatedBasePrice + soundLightsAddon + crewAddon;

  return (
    <div className="app">
      <Header />

      <main className="booking-page">
        {/* =========================================
            HERO SECTION
        ========================================== */}
        <section className="booking-hero">
          <div className="booking-hero-content">
            <div className="booking-eyebrow">
              <Sparkles size={14} />
              Verified Bhojpuri Talent Roster
            </div>

            <h1>
              Book Top Bhojpuri <strong>Celebrities & Creators</strong> for Your Special Event
            </h1>

            <p>
              Direct coordination with verified folk singers, stage dancers, comedians, celebrity anchors, and live bands for Weddings, Mahotsavs, Corporate Galas, and VIP Celebrations.
            </p>

            <div className="booking-hero-stats">
              <div className="hero-stat-box">
                <div className="stat-icon">
                  <Award size={20} />
                </div>
                <div className="stat-info">
                  <strong>100% Verified</strong>
                  <span>Top-tier Artists</span>
                </div>
              </div>

              <div className="hero-stat-box">
                <div className="stat-icon">
                  <ShieldCheck size={20} />
                </div>
                <div className="stat-info">
                  <strong>Secure Contracts</strong>
                  <span>Escrow & Date Guarantee</span>
                </div>
              </div>

              <div className="hero-stat-box">
                <div className="stat-icon">
                  <Zap size={20} />
                </div>
                <div className="stat-info">
                  <strong>4hr Response</strong>
                  <span>Direct Management Access</span>
                </div>
              </div>

              <div className="hero-stat-box">
                <div className="stat-icon">
                  <Users size={20} />
                </div>
                <div className="stat-info">
                  <strong>1,200+ Events</strong>
                  <span>Successfully Managed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            SEARCH & FILTER CONTROL HUB
        ========================================== */}
        <section className="booking-section">
          <div className="booking-filter-card">
            <div className="booking-top-controls">
              <div className="booking-search-input">
                <Search size={19} />
                <input
                  type="search"
                  placeholder="Search by artist name, songs, tags (e.g. Sangeet, Folk, Live Band)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    style={{ background: "none", border: "none", color: "#8c8c9e", cursor: "pointer" }}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="filter-select-wrapper">
                <MapPin size={17} />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  aria-label="Filter by City"
                >
                  {citiesList.map((city) => (
                    <option key={city} value={city}>
                      {city === "All Cities" ? "📍 All Locations" : `📍 ${city}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-select-wrapper">
                <SlidersHorizontal size={17} />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort Artists"
                >
                  <option value="recommended">⚡ Featured & Recommended</option>
                  <option value="rating">⭐ Highest Rated</option>
                  <option value="events">🏆 Most Experienced (Events)</option>
                  <option value="priceLow">💰 Price: Low to High</option>
                  <option value="priceHigh">💎 Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Category Chips Scroll */}
            <div className="category-chips-row">
              {categoryList.map((cat) => {
                const count =
                  cat.name === "All"
                    ? creatorsData.length
                    : creatorsData.filter((c) => c.category === cat.name).length;
                const isActive = category === cat.name;

                return (
                  <button
                    type="button"
                    key={cat.name}
                    className={`category-chip-btn ${isActive ? "active" : ""}`}
                    onClick={() => setCategory(cat.name)}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                    <span className="badge-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Event Type Tabs */}
          <div className="event-type-filter-bar">
            <div className="event-type-pills">
              {eventTypesList.map((type) => (
                <button
                  type="button"
                  key={type}
                  className={`event-pill ${selectedEventType === type ? "active" : ""}`}
                  onClick={() => setSelectedEventType(type)}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="results-count-text">
              Showing <strong>{filteredCreators.length}</strong> available creators
              {search && <span> for &ldquo;{search}&rdquo;</span>}
            </div>
          </div>

          {/* =========================================
              CREATORS GRID
          ========================================== */}
          <div className="booking-creators-grid">
            {filteredCreators.map((creator) => {
              const isLiked = likedCreators.includes(creator.id);

              return (
                <article className="booking-artist-card" key={creator.id}>
                  <div className="artist-card-media">
                    <img src={creator.image} alt={creator.name} loading="lazy" />

                    <div className="media-badge-left">
                      {creator.verified && (
                        <span className="verified-pill">
                          <CheckCircle2 size={12} /> Verified
                        </span>
                      )}
                      {creator.featured && (
                        <span className="badge-featured">
                          <Sparkles size={10} /> Popular
                        </span>
                      )}
                    </div>

                    <div className="media-badge-right" style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(creator.id);
                        }}
                        aria-label="Favorite creator"
                        style={{
                          background: isLiked ? "rgba(239, 33, 143, 0.85)" : "rgba(0, 0, 0, 0.6)",
                          border: "none",
                          borderRadius: "8px",
                          width: "30px",
                          height: "30px",
                          display: "grid",
                          placeItems: "center",
                          color: isLiked ? "#fff" : "#cbd5e1",
                          cursor: "pointer",
                          backdropFilter: "blur(6px)",
                          transition: "0.2s",
                        }}
                      >
                        <Heart size={14} fill={isLiked ? "currentColor" : "none"} />
                      </button>

                      <div className="rating-chip">
                        <Star size={13} fill="currentColor" />
                        {creator.rating}
                        <span>({creator.reviewsCount})</span>
                      </div>
                    </div>

                    <div className="artist-price-overlay">
                      <div className="price-estimate">
                        <span className="label">Performance Fee</span>
                        <span className="amount">{creator.priceRange}</span>
                      </div>
                      <span className="events-done-badge">
                        {creator.eventsDone}+ Shows
                      </span>
                    </div>
                  </div>

                  <div className="artist-card-body">
                    <h3 className="artist-main-name">
                      {creator.stageName || creator.name}
                    </h3>

                    <div className="artist-genre-row">
                      <span className="artist-category-label">
                        {creator.category}
                      </span>
                      <span className="artist-location-label">
                        <MapPin size={13} /> {creator.location}
                      </span>
                    </div>

                    <p className="artist-bio-text">{creator.bio}</p>

                    <div className="artist-tags-row">
                      {creator.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag-item">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="artist-card-buttons">
                      <button
                        type="button"
                        className="profile-btn"
                        onClick={() => setProfileModalCreator(creator)}
                      >
                        <Info size={15} /> Details
                      </button>

                      <button
                        type="button"
                        className="book-now-btn"
                        onClick={() => handleOpenBooking(creator)}
                      >
                        <CalendarDays size={15} /> Book Event
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {filteredCreators.length === 0 && (
              <div className="no-results-box">
                <Search size={36} color="#ef218f" />
                <h3>No matching creators found</h3>
                <p>Try clearing filters or searching for another talent category or city.</p>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                    setSelectedCity("All Cities");
                    setSelectedEventType("All Events");
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* =========================================
            WHY BOOK WITH US (TRUST SECTION)
        ========================================== */}
        <section className="why-book-section">
          <div className="section-heading">
            <div>
              <div className="heading-title">
                <ShieldCheck size={24} color="#ec238f" />
                Why Book via Dhamal & Bhojpuri Live
              </div>
              <p>Professional entertainment booking made transparent, safe, and hassle-free.</p>
            </div>
          </div>

          <div className="trust-features-grid">
            <div className="trust-feature-card">
              <div className="trust-icon-wrap">
                <CheckCircle2 size={24} />
              </div>
              <h3>100% Genuine Artists</h3>
              <p>Every creator is thoroughly identity-verified and personally auditioned by our entertainment board.</p>
            </div>

            <div className="trust-feature-card">
              <div className="trust-icon-wrap">
                <ShieldCheck size={24} />
              </div>
              <h3>Safe Escrow Guarantee</h3>
              <p>Your deposit is safeguarded in escrow. Payments are released strictly upon performance milestone completion.</p>
            </div>

            <div className="trust-feature-card">
              <div className="trust-icon-wrap">
                <PhoneCall size={24} />
              </div>
              <h3>Dedicated Event Coordinator</h3>
              <p>A personal backstage manager is assigned to handle sound checks, artist arrival, riders, and stage timing.</p>
            </div>

            <div className="trust-feature-card">
              <div className="trust-icon-wrap">
                <Zap size={24} />
              </div>
              <h3>Emergency Backup Artists</h3>
              <p>Instant replacement guarantee or full refund if any unforeseen travel issues occur with the primary talent.</p>
            </div>
          </div>
        </section>

        {/* =========================================
            FAQ ACCORDION
        ========================================== */}
        <section className="booking-faq-section">
          <div className="section-heading">
            <div>
              <div className="heading-title">
                <Sparkles size={22} color="#a855f7" />
                Frequently Asked Questions
              </div>
              <p>Answers to common questions regarding booking, riders, dates, and contracts.</p>
            </div>
          </div>

          <div className="faq-grid">
            {faqs.map((faq, idx) => (
              <div
                key={faq.q}
                className="faq-card"
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
              >
                <div className="faq-question-title">
                  <span>{faq.q}</span>
                  {expandedFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
                {expandedFaq === idx && (
                  <p className="faq-answer-text">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* =========================================
          CREATOR PROFILE / DETAILS MODAL
      ========================================== */}
      {profileModalCreator && (
        <div className="booking-modal-overlay" onClick={() => setProfileModalCreator(null)}>
          <div className="booking-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-banner">
              <div className="modal-artist-preview">
                <img
                  src={profileModalCreator.image}
                  alt={profileModalCreator.name}
                  className="modal-artist-avatar"
                />
                <div className="modal-title-text">
                  <h2>{profileModalCreator.stageName || profileModalCreator.name}</h2>
                  <p>
                    {profileModalCreator.category} • {profileModalCreator.location}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="modal-close-icon-btn"
                onClick={() => setProfileModalCreator(null)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-form-content">
              <div style={{ marginBottom: "20px" }}>
                <h4 style={{ color: "#d43cff", margin: "0 0 8px" }}>About the Artist</h4>
                <p style={{ color: "#a0a0b2", lineHeight: 1.6, fontSize: "14px", margin: 0 }}>
                  {profileModalCreator.bio}
                </p>
              </div>

              <div className="form-2col-grid" style={{ marginBottom: "20px" }}>
                <div style={{ background: "#0c0c14", padding: "14px", borderRadius: "12px", border: "1px solid #222232" }}>
                  <span style={{ fontSize: "11px", color: "#8c8c9e", textTransform: "uppercase" }}>Estimated Fee</span>
                  <div style={{ fontSize: "18px", fontWeight: 800, color: "#4ade80", marginTop: "4px" }}>
                    {profileModalCreator.priceRange}
                  </div>
                </div>

                <div style={{ background: "#0c0c14", padding: "14px", borderRadius: "12px", border: "1px solid #222232" }}>
                  <span style={{ fontSize: "11px", color: "#8c8c9e", textTransform: "uppercase" }}>Troupe Setup</span>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginTop: "4px" }}>
                    {profileModalCreator.teamSize}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <h4 style={{ color: "#fff", margin: "0 0 10px", fontSize: "14px" }}>
                  <Music size={15} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px", color: "#ff3399" }} />
                  Popular Performance Tracks / Routines
                </h4>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {profileModalCreator.sampleHits.map((hit) => (
                    <span
                      key={hit}
                      style={{
                        background: "#191929",
                        border: "1px solid #2d2d42",
                        padding: "6px 12px",
                        borderRadius: "8px",
                        fontSize: "12px",
                        color: "#e2e8f0",
                      }}
                    >
                      🎵 {hit}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ color: "#fff", margin: "0 0 10px", fontSize: "14px" }}>Languages & Repertoire</h4>
                <div style={{ display: "flex", gap: "8px" }}>
                  {profileModalCreator.languages.map((lang) => (
                    <span
                      key={lang}
                      style={{
                        background: "rgba(239, 33, 143, 0.1)",
                        border: "1px solid rgba(239, 33, 143, 0.3)",
                        padding: "4px 10px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        color: "#ff68b5",
                      }}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer-nav">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setProfileModalCreator(null)}
              >
                Close
              </button>

              <button
                type="button"
                className="primary-button"
                onClick={() => {
                  const creator = profileModalCreator;
                  setProfileModalCreator(null);
                  handleOpenBooking(creator);
                }}
              >
                Proceed to Book <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          MULTI-STEP BOOKING REQUEST MODAL
      ========================================== */}
      {bookingModalCreator && (
        <div className="booking-modal-overlay" onClick={() => setBookingModalCreator(null)}>
          <div className="booking-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-banner">
              <div className="modal-artist-preview">
                <img
                  src={bookingModalCreator.image}
                  alt={bookingModalCreator.name}
                  className="modal-artist-avatar"
                />
                <div className="modal-title-text">
                  <h2>Book {bookingModalCreator.stageName || bookingModalCreator.name}</h2>
                  <p>
                    {bookingModalCreator.category} • Range: {bookingModalCreator.priceRange}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="modal-close-icon-btn"
                onClick={() => setBookingModalCreator(null)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {!bookingSuccessRef ? (
              <>
                <div className="modal-stepper-bar">
                  <button
                    type="button"
                    className={`step-btn ${bookingStep === 1 ? "active" : ""}`}
                    onClick={() => setBookingStep(1)}
                  >
                    <span className="step-num">1</span>
                    <span>Event Details</span>
                  </button>

                  <button
                    type="button"
                    className={`step-btn ${bookingStep === 2 ? "active" : ""}`}
                    onClick={() => setBookingStep(2)}
                  >
                    <span className="step-num">2</span>
                    <span>Sound & Preferences</span>
                  </button>

                  <button
                    type="button"
                    className={`step-btn ${bookingStep === 3 ? "active" : ""}`}
                    onClick={() => setBookingStep(3)}
                  >
                    <span className="step-num">3</span>
                    <span>Contact & Confirm</span>
                  </button>
                </div>

                <form onSubmit={handleBookingSubmit}>
                  <div className="modal-form-content">
                    {/* STEP 1: EVENT DETAILS */}
                    {bookingStep === 1 && (
                      <div className="form-2col-grid">
                        <div className="form-group-item">
                          <label>Event Type</label>
                          <select
                            value={formData.eventType}
                            onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                            required
                          >
                            <option value="Wedding">💍 Wedding / Sangeet</option>
                            <option value="Concert">🎤 Live Concert / Mahotsav</option>
                            <option value="Cultural Event">🎪 Cultural & Folk Festival</option>
                            <option value="College Event">🏛️ College Fest / Youth Fest</option>
                            <option value="Corporate Event">🏢 Corporate & Brand Launch</option>
                            <option value="Birthday">🎂 Birthday & Private Party</option>
                          </select>
                        </div>

                        <div className="form-group-item">
                          <label>
                            <CalendarDays size={14} /> Event Date
                          </label>
                          <input
                            type="date"
                            required
                            value={formData.eventDate}
                            onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                          />
                        </div>

                        <div className="form-group-item">
                          <label>
                            <Clock size={14} /> Start Time
                          </label>
                          <input
                            type="time"
                            required
                            value={formData.preferredTime}
                            onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                          />
                        </div>

                        <div className="form-group-item">
                          <label>Expected Duration</label>
                          <select
                            value={formData.durationHours}
                            onChange={(e) => setFormData({ ...formData, durationHours: e.target.value })}
                          >
                            <option value="2">2 Hours Show</option>
                            <option value="3">3 Hours Standard Slot</option>
                            <option value="4">4 Hours Full Evening</option>
                            <option value="full-night">Full Night (Shaadi / Barat)</option>
                          </select>
                        </div>

                        <div className="form-group-item form-full-col">
                          <label>
                            <MapPin size={14} /> Venue City & Location
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Maurya Hotel Grand Hall, Patna, Bihar"
                            value={formData.eventLocation}
                            onChange={(e) => setFormData({ ...formData, eventLocation: e.target.value })}
                          />
                        </div>

                        <div className="form-group-item form-full-col">
                          <label>
                            <Users size={14} /> Expected Audience Count
                          </label>
                          <select
                            value={formData.audienceCount}
                            onChange={(e) => setFormData({ ...formData, audienceCount: e.target.value })}
                          >
                            <option value="100">Intimate Gathering (Up to 100 people)</option>
                            <option value="250">Standard Wedding (100 - 300 people)</option>
                            <option value="800">Grand Celebration (300 - 1,000 people)</option>
                            <option value="2000">Mass Concert (1,000+ people)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: PREFERENCES & ADDONS */}
                    {bookingStep === 2 && (
                      <div className="form-2col-grid">
                        <div className="form-group-item form-full-col">
                          <label>Production & Stage Add-ons</label>
                          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                            <label className="form-checkbox-row">
                              <input
                                type="checkbox"
                                checked={formData.needsSoundAndLights}
                                onChange={(e) =>
                                  setFormData({ ...formData, needsSoundAndLights: e.target.checked })
                                }
                              />
                              <div>
                                <strong>Include Pro PA Sound & Stage Lighting System</strong>
                                <div style={{ fontSize: "11px", color: "#8c8c9e" }}>
                                  Includes dual subwoofers, line array speakers, wireless mics & stage spotlights (+₹15,000)
                                </div>
                              </div>
                            </label>

                            <label className="form-checkbox-row">
                              <input
                                type="checkbox"
                                checked={formData.needsStageCrew}
                                onChange={(e) =>
                                  setFormData({ ...formData, needsStageCrew: e.target.checked })
                                }
                              />
                              <div>
                                <strong>Dedicated Stage Floor Manager & VIP Security</strong>
                                <div style={{ fontSize: "11px", color: "#8c8c9e" }}>
                                  Guarantees smooth backstage flow, green room management & crowd barricade (+₹8,000)
                                </div>
                              </div>
                            </label>
                          </div>
                        </div>

                        <div className="form-group-item form-full-col">
                          <label>Special Song Requests or Event Notes</label>
                          <textarea
                            rows={3}
                            placeholder="Mention favorite Bhojpuri songs, couple entry music, or specific schedule timing..."
                            value={formData.specialRequests}
                            onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                          />
                        </div>

                        <div className="booking-cost-calc form-full-col">
                          <div className="calc-row">
                            <span>Artist Booking Base (Estimated):</span>
                            <strong>₹{estimatedBasePrice.toLocaleString("en-IN")}</strong>
                          </div>
                          {formData.needsSoundAndLights && (
                            <div className="calc-row">
                              <span>Pro Sound & Lighting Add-on:</span>
                              <span>+₹15,000</span>
                            </div>
                          )}
                          {formData.needsStageCrew && (
                            <div className="calc-row">
                              <span>Stage Management Crew:</span>
                              <span>+₹8,000</span>
                            </div>
                          )}
                          <div className="calc-row total">
                            <span>Estimated Total Package:</span>
                            <span style={{ color: "#4ade80" }}>
                              ₹{totalEstimate.toLocaleString("en-IN")}*
                            </span>
                          </div>
                          <div style={{ fontSize: "11px", color: "#8c8c9e", marginTop: "4px" }}>
                            *Final quotation subject to travel distance & date availability.
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: CONTACT & CONFIRM */}
                    {bookingStep === 3 && (
                      <div className="form-2col-grid">
                        <div className="form-group-item form-full-col">
                          <label>Your Full Name / Organization Name</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Ramesh Kumar Sharma"
                            value={formData.clientName}
                            onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                          />
                        </div>

                        <div className="form-group-item">
                          <label>Phone / WhatsApp Number</label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. +91 98765 43210"
                            value={formData.contactNumber}
                            onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                          />
                        </div>

                        <div className="form-group-item">
                          <label>Email Address</label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. ramesh@gmail.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>

                        <div className="form-group-item form-full-col">
                          <div
                            style={{
                              background: "rgba(16, 185, 129, 0.08)",
                              border: "1px solid rgba(16, 185, 129, 0.2)",
                              padding: "14px",
                              borderRadius: "12px",
                              fontSize: "12px",
                              color: "#86efac",
                            }}
                          >
                            <ShieldCheck size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: "6px" }} />
                            Your request will be submitted to the official Dhamal Events management team. We will call you within 4 hours to verify slot availability and send the official booking agreement.
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="modal-footer-nav">
                    {bookingStep > 1 ? (
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => setBookingStep((prev) => (prev - 1) as 1 | 2)}
                      >
                        Back
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => setBookingModalCreator(null)}
                      >
                        Cancel
                      </button>
                    )}

                    {bookingStep < 3 ? (
                      <button
                        type="button"
                        className="primary-button"
                        onClick={() => setBookingStep((prev) => (prev + 1) as 2 | 3)}
                      >
                        Next Step <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button type="submit" className="primary-button">
                        <CheckCircle2 size={16} /> Confirm & Submit Request
                      </button>
                    )}
                  </div>
                </form>
              </>
            ) : (
              /* SUCCESS STATE */
              <div className="booking-success-box">
                <div className="success-check-icon">
                  <CheckCircle2 size={42} />
                </div>
                <h2 style={{ fontSize: "24px", color: "#fff", margin: "0 0 8px" }}>
                  Booking Request Received!
                </h2>
                <p style={{ color: "#a4a4b8", fontSize: "14px", maxWidth: "450px", margin: "0 auto" }}>
                  Thank you, <strong>{formData.clientName || "Valued Client"}</strong>. Your booking inquiry for{" "}
                  <strong>{bookingModalCreator.stageName || bookingModalCreator.name}</strong> on{" "}
                  <strong>{formData.eventDate || "selected date"}</strong> has been registered.
                </p>

                <div className="success-booking-ref">
                  Reference ID: <strong>{bookingSuccessRef}</strong>
                </div>

                <p style={{ fontSize: "13px", color: "#8c8c9e" }}>
                  Our event coordinator will reach out to <strong>{formData.contactNumber || "your phone"}</strong> shortly with confirmation.
                </p>

                <div className="success-action-btns">
                  <a
                    href={`https://wa.me/919999999999?text=${encodeURIComponent(
                      `Hello Dhamal Events, I submitted a booking request (${bookingSuccessRef}) for ${bookingModalCreator.name}. Please confirm status.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp-support-btn"
                  >
                    <PhoneCall size={16} /> Chat on WhatsApp
                  </a>

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => {
                      setBookingModalCreator(null);
                      setBookingSuccessRef(null);
                    }}
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default BookForEvent;