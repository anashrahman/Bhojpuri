import { useState } from "react";
import {
  X,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Music,
  DollarSign,
  User,
  Video,
  ShieldCheck,
} from "lucide-react";
import { FaInstagram, FaYoutube } from "react-icons/fa";

interface BecomeCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function BecomeCreatorModal({ isOpen, onClose }: BecomeCreatorModalProps) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    stageName: "",
    phone: "",
    email: "",
    city: "Patna, Bihar",
    category: "Dance",
    experienceYears: "3-5 Years",
    feePerEvent: "40000",
    instagramHandle: "",
    youtubeLink: "",
    sampleVideoUrl: "",
    bio: "",
    agreeTerms: true,
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const appRef = `CRT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(appRef);
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    onClose();
  };

  return (
    <div className="booking-modal-overlay" onClick={handleResetAndClose}>
      <div
        className="booking-modal-container"
        style={{ maxWidth: "680px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header-banner">
          <div className="modal-artist-preview">
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #ef218f, #9b32ff)",
                display: "grid",
                placeItems: "center",
                color: "#fff",
                fontSize: "20px",
              }}
            >
              ✨
            </div>
            <div className="modal-title-text">
              <h2>Become a Creator</h2>
              <p>Join Bhojpuri Live & get booked directly for events</p>
            </div>
          </div>

          <button
            type="button"
            className="modal-close-icon-btn"
            onClick={handleResetAndClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {!submittedRef ? (
          <form onSubmit={handleSubmit}>
            <div className="modal-form-content" style={{ maxHeight: "72vh" }}>
              <div style={{ marginBottom: "18px" }}>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "#ff3399",
                    letterSpacing: "0.05em",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <User size={14} /> Personal & Contact Details
                </span>
              </div>

              <div className="form-2col-grid">
                <div className="form-group-item">
                  <label>Legal Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label>Stage / Artist Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Music / Anjali Dance"
                    value={formData.stageName}
                    onChange={(e) => setFormData({ ...formData, stageName: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label>
                    <Phone size={13} /> Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label>
                    <Mail size={13} /> Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. yourname@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label>
                    <MapPin size={13} /> Base Location / City *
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
                    <option value="Other">Other Location</option>
                  </select>
                </div>

                <div className="form-group-item">
                  <label>
                    <Music size={13} /> Performance Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                  >
                    <option value="Dance">💃 Stage & Folk Dance</option>
                    <option value="Bhojpuri Music">🎵 Bhojpuri Folk / Lokgeet Singer</option>
                    <option value="Singing">🎤 Live Vocalist & Orchestra</option>
                    <option value="Entertainment">🎭 Celebrity Anchor / Stage Host</option>
                    <option value="Comedy">😂 Stand-up / Hasya Kavi</option>
                    <option value="DJ & Band">🎧 DJ & Live Dhol Troupe</option>
                  </select>
                </div>

                <div className="form-group-item">
                  <label>Experience Level</label>
                  <select
                    value={formData.experienceYears}
                    onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                  >
                    <option value="1-2 Years">1 - 2 Years (Upcoming)</option>
                    <option value="3-5 Years">3 - 5 Years (Established)</option>
                    <option value="6-10 Years">6 - 10 Years (Experienced)</option>
                    <option value="10+ Years">10+ Years (Senior Artist)</option>
                  </select>
                </div>

                <div className="form-group-item">
                  <label>
                    <DollarSign size={13} /> Expected Fee Per Show (₹ INR) *
                  </label>
                  <input
                    type="number"
                    required
                    min="5000"
                    step="1000"
                    placeholder="e.g. 40000"
                    value={formData.feePerEvent}
                    onChange={(e) => setFormData({ ...formData, feePerEvent: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label>
                    <FaInstagram size={13} color="#e1306c" /> Instagram Handle / Profile
                  </label>
                  <input
                    type="text"
                    placeholder="@yourhandle or profile link"
                    value={formData.instagramHandle}
                    onChange={(e) => setFormData({ ...formData, instagramHandle: e.target.value })}
                  />
                </div>

                <div className="form-group-item">
                  <label>
                    <FaYoutube size={13} color="#ff0000" /> YouTube Channel Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://youtube.com/@channel"
                    value={formData.youtubeLink}
                    onChange={(e) => setFormData({ ...formData, youtubeLink: e.target.value })}
                  />
                </div>

                <div className="form-group-item form-full-col">
                  <label>
                    <Video size={13} /> Sample Performance Video / Reel Link *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="Paste link to your YouTube video, Google Drive, or Instagram reel"
                    value={formData.sampleVideoUrl}
                    onChange={(e) => setFormData({ ...formData, sampleVideoUrl: e.target.value })}
                  />
                </div>

                <div className="form-group-item form-full-col">
                  <label>Short Bio & Specialty Details</label>
                  <textarea
                    rows={2}
                    placeholder="Mention major events performed, troupe details, or special routine highlights..."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  />
                </div>

                <div className="form-group-item form-full-col">
                  <div
                    style={{
                      background: "rgba(239, 33, 143, 0.08)",
                      border: "1px solid rgba(239, 33, 143, 0.2)",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#e2e8f0",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <ShieldCheck size={18} color="#ff3399" />
                    <span>
                      100% direct payouts with zero commission cuts. Verified creators receive official platform promotion.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer-nav">
              <button type="button" className="secondary-button" onClick={handleResetAndClose}>
                Cancel
              </button>

              <button type="submit" className="primary-button">
                <CheckCircle2 size={16} /> Submit Creator Application
              </button>
            </div>
          </form>
        ) : (
          /* SUCCESS STATE */
          <div className="booking-success-box">
            <div className="success-check-icon">
              <CheckCircle2 size={42} />
            </div>

            <h2 style={{ fontSize: "24px", color: "#fff", margin: "0 0 8px" }}>
              Application Submitted!
            </h2>
            <p style={{ color: "#a4a4b8", fontSize: "14px", maxWidth: "480px", margin: "0 auto" }}>
              Thank you, <strong>{formData.stageName || formData.fullName}</strong>. Your creator onboarding request has been submitted for verification.
            </p>

            <div className="success-booking-ref">
              Application ID: <strong>#{submittedRef}</strong>
            </div>

            <p style={{ fontSize: "13px", color: "#8c8c9e", maxWidth: "450px", margin: "10px auto" }}>
              Our talent acquisition team will review your demo video and contact you on{" "}
              <strong>{formData.phone}</strong> within 24 to 48 hours.
            </p>

            <div className="success-action-btns" style={{ marginTop: "24px" }}>
              <button type="button" className="primary-button" onClick={handleResetAndClose}>
                Got it, Thank you!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BecomeCreatorModal;
