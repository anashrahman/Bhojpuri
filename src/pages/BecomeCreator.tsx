import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award,
  Phone,
  Mail,
  MapPin,
  Music,
  Video,
  TrendingUp,
  DollarSign,
  Users,
  Check,
  CalendarDays,
} from "lucide-react";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";

function BecomeCreator() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    stageName: "",
    phone: "",
    email: "",
    city: "Patna, Bihar",
    profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    category: "Dance",
    experienceYears: "3-5 Years",
    eventsDoneCount: "50-100 Shows",
    teamSize: "Solo Performer",
    languages: ["Bhojpuri", "Hindi"],
    minFee: "35000",
    maxFee: "70000",
    instagramUrl: "",
    youtubeUrl: "",
    sampleVideoUrl: "",
    aboutBio: "",
    agreeTerms: true,
  });

  const handleLanguageToggle = (lang: string) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.includes(lang)
        ? prev.languages.filter((l) => l !== lang)
        : [...prev.languages, lang],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const appRef = `CRT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(appRef);
  };

  return (
    <div className="app">
      <Header />

      <main className="creator-onboarding-page">
        {/* =========================================
            HEADER HERO BANNER
        ========================================== */}
        <section className="creator-hero-banner">
          <div className="creator-hero-content">
            <div className="booking-eyebrow">
              <Sparkles size={14} />
              Creator Partnership Program
            </div>

            <h1>
              Join Bhojpuri Live as a <strong>Verified Creator</strong>
            </h1>

            <p>
              Get discovered by thousands of event organizers, wedding planners, and festival committees. Monetize your live shows and bookings directly with zero middleman deductions.
            </p>

            <div className="creator-perks-row">
              <div className="perk-item">
                <div className="perk-icon">
                  <DollarSign size={18} />
                </div>
                <div>
                  <strong>Direct Payouts</strong>
                  <span>No commission cuts</span>
                </div>
              </div>

              <div className="perk-item">
                <div className="perk-icon">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <strong>Escrow Security</strong>
                  <span>100% advance deposit</span>
                </div>
              </div>

              <div className="perk-item">
                <div className="perk-icon">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <strong>Massive Reach</strong>
                  <span>50k+ monthly organizers</span>
                </div>
              </div>

              <div className="perk-item">
                <div className="perk-icon">
                  <Award size={18} />
                </div>
                <div>
                  <strong>Verified Tag</strong>
                  <span>Official artist badge</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            REGISTRATION / APPLICATION FORM
        ========================================== */}
        <section className="creator-form-section">
          <div className="creator-form-card">
            {!submittedRef ? (
              <>
                <div className="form-wizard-header">
                  <div>
                    <h2>Creator Registration Application</h2>
                    <p>Fill out the application below to get verified and listed on our booking roster.</p>
                  </div>

                  <div className="wizard-step-bubbles">
                    <div className={`step-bubble ${currentStep >= 1 ? "active" : ""}`}>
                      <span>1</span>
                      <label>Profile</label>
                    </div>
                    <div className="step-line" />
                    <div className={`step-bubble ${currentStep >= 2 ? "active" : ""}`}>
                      <span>2</span>
                      <label>Talent & Troupe</label>
                    </div>
                    <div className="step-line" />
                    <div className={`step-bubble ${currentStep >= 3 ? "active" : ""}`}>
                      <span>3</span>
                      <label>Fee & Portfolio</label>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="creator-application-form">
                  {/* STEP 1: PERSONAL & STAGE IDENTITY */}
                  {currentStep === 1 && (
                    <div className="form-fields-grid">
                      <div className="form-field-item">
                        <label>Legal Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ramesh Kumar"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item">
                        <label>Stage / Professional Artist Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ramesh Music / Rocking Ramesh"
                          value={formData.stageName}
                          onChange={(e) => setFormData({ ...formData, stageName: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item">
                        <label>
                          <Phone size={14} /> Phone / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item">
                        <label>
                          <Mail size={14} /> Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. ramesh.artist@gmail.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item">
                        <label>
                          <MapPin size={14} /> Base City & State *
                        </label>
                        <select
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          required
                        >
                          <option value="Patna, Bihar">Patna, Bihar</option>
                          <option value="Varanasi, UP">Varanasi, UP</option>
                          <option value="Gorakhpur, UP">Gorakhpur, UP</option>
                          <option value="Siwan, Bihar">Siwan, Bihar</option>
                          <option value="Ara, Bihar">Ara, Bihar</option>
                          <option value="Muzaffarpur, Bihar">Muzaffarpur, Bihar</option>
                          <option value="Lucknow, UP">Lucknow, UP</option>
                          <option value="Delhi NCR">Delhi NCR</option>
                          <option value="Mumbai, Maharashtra">Mumbai, Maharashtra</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div className="form-field-item">
                        <label>Profile Picture URL / Photo Link *</label>
                        <input
                          type="url"
                          required
                          placeholder="https://... (Image link or Instagram photo)"
                          value={formData.profileImage}
                          onChange={(e) => setFormData({ ...formData, profileImage: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item full-width">
                        <label>Short Artist Bio & Stage Intro *</label>
                        <textarea
                          rows={3}
                          required
                          placeholder="Tell us about your background, major shows performed, and your unique style..."
                          value={formData.aboutBio}
                          onChange={(e) => setFormData({ ...formData, aboutBio: e.target.value })}
                        />
                      </div>
                    </div>
                  )}

                  {/* STEP 2: TALENT & TROUPE SETUP */}
                  {currentStep === 2 && (
                    <div className="form-fields-grid">
                      <div className="form-field-item">
                        <label>
                          <Music size={14} /> Primary Performance Genre *
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          required
                        >
                          <option value="Dance">💃 Stage & Folk Dance</option>
                          <option value="Bhojpuri Music">🎵 Bhojpuri Folk & Lokgeet Singer</option>
                          <option value="Singing">🎤 Live Vocalist & Orchestra</option>
                          <option value="Entertainment">🎭 Celebrity Host / Anchor</option>
                          <option value="Comedy">😂 Stand-up Comedian / Hasya Kavi</option>
                          <option value="DJ & Band">🎧 Live DJ & Punjabi Dhol</option>
                        </select>
                      </div>

                      <div className="form-field-item">
                        <label>
                          <Users size={14} /> Troupe / Team Setup *
                        </label>
                        <select
                          value={formData.teamSize}
                          onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                          required
                        >
                          <option value="Solo Performer">Solo Performer</option>
                          <option value="Duo (2 Artists)">Duo (2 Artists)</option>
                          <option value="Small Troupe (3 - 5 Members)">Small Troupe (3 - 5 Members)</option>
                          <option value="Grand Troupe (6 - 12 Members)">Grand Troupe (6 - 12 Members)</option>
                          <option value="Full Orchestra Live Band">Full Orchestra Live Band</option>
                        </select>
                      </div>

                      <div className="form-field-item">
                        <label>Experience in Industry *</label>
                        <select
                          value={formData.experienceYears}
                          onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                        >
                          <option value="1-2 Years">1 - 2 Years (Rising Talent)</option>
                          <option value="3-5 Years">3 - 5 Years (Established)</option>
                          <option value="6-10 Years">6 - 10 Years (Senior Performer)</option>
                          <option value="10+ Years">10+ Years (Veteran Celebrity)</option>
                        </select>
                      </div>

                      <div className="form-field-item">
                        <label>Shows Completed Till Date *</label>
                        <select
                          value={formData.eventsDoneCount}
                          onChange={(e) => setFormData({ ...formData, eventsDoneCount: e.target.value })}
                        >
                          <option value="10-30 Shows">10 - 30 Shows</option>
                          <option value="30-80 Shows">30 - 80 Shows</option>
                          <option value="80-150 Shows">80 - 150 Shows</option>
                          <option value="150+ Shows">150+ Shows</option>
                        </select>
                      </div>

                      <div className="form-field-item full-width">
                        <label>Languages You Perform In *</label>
                        <div className="lang-checkboxes-row">
                          {["Bhojpuri", "Hindi", "Maithili", "Magahi", "Angika", "Urdu", "Punjabi"].map((lang) => {
                            const isSelected = formData.languages.includes(lang);
                            return (
                              <button
                                type="button"
                                key={lang}
                                className={`lang-toggle-pill ${isSelected ? "active" : ""}`}
                                onClick={() => handleLanguageToggle(lang)}
                              >
                                {isSelected ? <Check size={14} /> : null}
                                {lang}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: FEE RANGE & SOCIAL LINKS */}
                  {currentStep === 3 && (
                    <div className="form-fields-grid">
                      <div className="form-field-item">
                        <label>
                          <DollarSign size={14} /> Minimum Fee Per Show (₹ INR) *
                        </label>
                        <input
                          type="number"
                          required
                          min="5000"
                          step="1000"
                          placeholder="e.g. 35000"
                          value={formData.minFee}
                          onChange={(e) => setFormData({ ...formData, minFee: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item">
                        <label>
                          <DollarSign size={14} /> Maximum Fee Per Show (₹ INR) *
                        </label>
                        <input
                          type="number"
                          required
                          min="10000"
                          step="1000"
                          placeholder="e.g. 70000"
                          value={formData.maxFee}
                          onChange={(e) => setFormData({ ...formData, maxFee: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item">
                        <label>
                          <FaInstagram size={14} color="#e1306c" /> Instagram Profile Link
                        </label>
                        <input
                          type="url"
                          placeholder="https://instagram.com/yourhandle"
                          value={formData.instagramUrl}
                          onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item">
                        <label>
                          <FaYoutube size={14} color="#ff0000" /> YouTube Channel Link
                        </label>
                        <input
                          type="url"
                          placeholder="https://youtube.com/@yourchannel"
                          value={formData.youtubeUrl}
                          onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item full-width">
                        <label>
                          <Video size={14} /> Sample Performance Video / Reel Link *
                        </label>
                        <input
                          type="url"
                          required
                          placeholder="Link to YouTube / Google Drive / Instagram Live performance video"
                          value={formData.sampleVideoUrl}
                          onChange={(e) => setFormData({ ...formData, sampleVideoUrl: e.target.value })}
                        />
                      </div>

                      <div className="form-field-item full-width">
                        <label className="form-checkbox-row">
                          <input
                            type="checkbox"
                            checked={formData.agreeTerms}
                            onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                            required
                          />
                          <span>
                            I confirm that the information provided is accurate and I agree to the Dhamal & Bhojpuri Live creator community standards and escrow guarantee terms.
                          </span>
                        </label>
                      </div>
                    </div>
                  )}

                  {/* FORM NAVIGATION BUTTONS */}
                  <div className="wizard-actions-bar">
                    {currentStep > 1 ? (
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() => setCurrentStep((prev) => (prev - 1) as 1 | 2)}
                      >
                        Previous Step
                      </button>
                    ) : (
                      <Link to="/" className="secondary-button">
                        Cancel
                      </Link>
                    )}

                    {currentStep < 3 ? (
                      <button
                        type="button"
                        className="primary-button"
                        onClick={() => setCurrentStep((prev) => (prev + 1) as 2 | 3)}
                      >
                        Next Step <ArrowRight size={16} />
                      </button>
                    ) : (
                      <button type="submit" className="primary-button submit-app-btn">
                        <CheckCircle2 size={18} /> Submit Creator Application
                      </button>
                    )}
                  </div>
                </form>
              </>
            ) : (
              /* SUCCESS STATE */
              <div className="creator-success-view">
                <div className="success-check-icon">
                  <CheckCircle2 size={44} />
                </div>

                <h2>Application Submitted Successfully!</h2>
                <p>
                  Congratulations <strong>{formData.stageName || formData.fullName}</strong>. Your creator verification application has been received.
                </p>

                <div className="success-booking-ref">
                  Application ID: <strong>#{submittedRef}</strong>
                </div>

                <div className="verification-steps-box">
                  <h4>What happens next?</h4>
                  <ul>
                    <li>
                      <CheckCircle2 size={16} color="#10b981" />
                      <span><strong>Audition & Verification</strong>: Our talent curation team reviews your performance video link within 24-48 hours.</span>
                    </li>
                    <li>
                      <CheckCircle2 size={16} color="#10b981" />
                      <span><strong>Onboarding Call</strong>: We will contact you at <strong>{formData.phone}</strong> to confirm your slot availability and price rates.</span>
                    </li>
                    <li>
                      <CheckCircle2 size={16} color="#10b981" />
                      <span><strong>Go Live & Get Booked</strong>: Your profile will receive the official <strong>Verified Creator Badge</strong> and appear in the Event Booking Directory!</span>
                    </li>
                  </ul>
                </div>

                <div className="success-action-btns">
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => navigate("/book-for-event")}
                  >
                    <CalendarDays size={16} /> View Booking Directory
                  </button>

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => navigate("/")}
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default BecomeCreator;
