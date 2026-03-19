import React from "react";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    text: "The physiotherapy sessions completely transformed my recovery. I was back on my feet in half the expected time.",
    name: "Amardeep Singh",
    role: "Sports Injury Recovery",
    rating: 4,
  },
  {
    text: "Incredibly professional staff. They listened carefully and designed a treatment plan that actually worked for my chronic back pain.",
    name: "Arvinder Singh",
    role: "Chronic Pain Patient",
    rating: 5,
  },
  {
    text: "The team simplified my rehab routine and made it easy to follow at home. The progress has been outstanding.",
    name: "Mandeep",
    role: "Post-Surgery Rehab",
    rating: 4,
  },
  {
    text: "Fast, mobile-friendly booking and incredibly attentive care. Managing my appointments has never been easier.",
    name: "Chetan Sinha",
    role: "Osteopathy Patient",
    rating: 4,
  },
  {
    text: "My sessions were structured properly and the results have been consistent and efficient. Highly recommend.",
    name: "Mr. Sunil Khatri",
    role: "Chiropractic Patient",
    rating: 4,
  },
  {
    text: "They focused on my actual goals, not just generic exercises. I'm now performing better than before my injury.",
    name: "Sahil Tuteja",
    role: "Sports Physiotherapy",
    rating: 5,
  },
  {
    text: "A calm, collaborative environment. Every session felt purposeful and I always left feeling better than when I arrived.",
    name: "Akash Chauhan",
    role: "General Physiotherapy",
    rating: 4,
  },
  {
    text: "They aligned my treatment with my lifestyle. Everything now feels like part of one cohesive recovery journey.",
    name: "SK & KD",
    role: "Couples Rehab Program",
    rating: 5,
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar
          key={i}
          size={13}
          className={i < count ? "text-purple-500" : "text-gray-200"}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ item }) {
  return (
    <div className="marquee-card">
      <span className="quote-mark">💬</span>
      <p className="card-text">{item.text}</p>
      <div className="card-footer">
        <div className="avatar">
          {item.name.charAt(0)}
        </div>
        <div>
          <p className="card-name">{item.name}</p>
          <p className="card-role">{item.role}</p>
          <StarRating count={item.rating} />
        </div>
      </div>
    </div>
  );
}

export default function Testimonial() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section className="testimonial-section">
      {/* Background blobs */}
      <div className="t-blob t-blob-left" />
      <div className="t-blob t-blob-right" />

      {/* Header */}
      <div className="t-header">
        <div className="t-badge">
          <span className="t-badge-dot" />
          Patient Stories
        </div>
        <h2 className="t-title">
          What Our Clients <span className="t-title-accent">Have to Say</span>
        </h2>
        <p className="t-subtitle">
          Real experiences from real patients on their journey to recovery
        </p>
      </div>

      {/* Row 1 — scrolls left */}
      <div className="marquee-wrapper mask-left-right">
        <div className="marquee-track">
          {doubled.map((item, i) => (
            <TestimonialCard key={i} item={item} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="marquee-wrapper mask-left-right" style={{ marginTop: "20px" }}>
        <div className="marquee-track reverse">
          {doubled.map((item, i) => (
            <TestimonialCard key={i} item={item} />
          ))}
        </div>
      </div>

      <style>{`
        /* ── SECTION ── */
        .testimonial-section {
          position: relative;
          overflow: hidden;
          
          padding: 80px 0 100px;
        }

        /* ── BLOBS ── */
        .t-blob {
          position: absolute;
          width: 500px; height: 500px;
          border-radius: 50%;
          filter: blur(110px);
          pointer-events: none;
          z-index: 0;
        }
        .t-blob-left {
          background: radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%);
          top: -10%; left: -10%;
        }
        .t-blob-right {
          background: radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%);
          bottom: -10%; right: -10%;
        }

        /* ── HEADER ── */
        .t-header {
          position: relative;
          z-index: 1;
          text-align: center;
          margin-bottom: 52px;
          padding: 0 20px;
        }
        .t-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: white;
          border: 1px solid rgba(139,92,246,0.25);
          border-radius: 999px;
          padding: 5px 16px;
          font-size: 0.82rem;
          font-weight: 600;
          color: #7c3aed;
          margin-bottom: 16px;
          box-shadow: 0 2px 12px rgba(139,92,246,0.1);
        }
        .t-badge-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #a855f7;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.85); }
        }
        .t-title {
          font-size: clamp(1.9rem, 4.5vw, 3rem);
          font-weight: 800;
          color: #1a1a2e;
          letter-spacing: -0.02em;
          margin: 0 0 12px;
          line-height: 1.15;
        }
        .t-title-accent {
          background: linear-gradient(90deg, #7c3aed, #a855f7, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .t-subtitle {
          color: #6b7280;
          font-size: 1rem;
          margin: 0;
        }

        /* ── MARQUEE WRAPPER ── */
        .marquee-wrapper {
          position: relative;
          z-index: 1;
          width: 100%;
          overflow: hidden;
        }
        .mask-left-right {
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
        }

        /* ── TRACK ── */
        .marquee-track {
          display: flex;
          gap: 20px;
          width: max-content;
          animation: scroll-left 35s linear infinite;
          padding: 12px 0;
        }
        .marquee-track.reverse {
          animation: scroll-right 40s linear infinite;
        }
        @keyframes scroll-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .marquee-track:hover,
        // .marquee-track.reverse:hover {
        //   animation-play-state: paused;
        // }

        /* ── CARD ── */
        .marquee-card {
          min-width: 320px;
          max-width: 340px;
          background: linear-gradient(145deg, #ffffff 0%, #faf5ff 100%);
          border: 1.5px solid rgba(139,92,246,0.18);
          border-radius: 28px 28px 28px 6px;
          padding: 26px 26px 22px;
          position: relative;
          box-shadow:
            0 4px 24px rgba(139,92,246,0.1),
            0 1px 4px rgba(139,92,246,0.06);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          cursor: default;
          flex-shrink: 0;
          overflow: hidden;
        }

        /* Soft purple wash in top-right corner */
        .marquee-card::before {
          content: '';
          position: absolute;
          top: -30px; right: -30px;
          width: 100px; height: 100px;
          background: radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        /* Bottom accent line */
        .marquee-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #7c3aed, #a855f7, #818cf8);
          border-radius: 0 0 6px 6px;
        }

        .marquee-card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow:
            0 20px 48px rgba(139,92,246,0.2),
            0 4px 12px rgba(139,92,246,0.1);
          border-color: rgba(139,92,246,0.38);
        }

        /* Emoji quote */
        .quote-mark {
          font-size: 2.2rem;
          line-height: 1;
          margin-bottom: 10px;
          display: block;
          filter: drop-shadow(0 2px 4px rgba(124,58,237,0.2));
        }

        .card-text {
          font-size: 0.875rem;
          color: #4b5563;
          line-height: 1.75;
          margin: 0 0 20px;
          position: relative;
          z-index: 1;
        }

        .card-footer {
          display: flex;
          align-items: center;
          gap: 12px;
          border-top: 1px solid rgba(139,92,246,0.1);
          padding-top: 16px;
        }

        .avatar {
          width: 42px; height: 42px;
          border-radius: 14px;
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          color: white;
          font-weight: 800;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(124,58,237,0.35);
        }

        .card-name {
          font-size: 0.88rem;
          font-weight: 700;
          color: #1a1a2e;
          margin: 0 0 2px;
        }
        .card-role {
          font-size: 0.72rem;
          color: #a78bfa;
          font-weight: 500;
          margin: 0 0 4px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* ── MOBILE ── */
        @media (max-width: 640px) {
          .marquee-card { min-width: 260px; padding: 20px; }
          .mask-left-right {
            mask-image: none;
            -webkit-mask-image: none;
          }
          .marquee-track { animation-duration: 55s; }
          .marquee-track.reverse { animation-duration: 60s; }
        }
      `}</style>
    </section>
  );
}