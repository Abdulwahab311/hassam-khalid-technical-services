"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, X, Quote, Send, MessageSquarePlus } from "lucide-react";

const VISIBLE_COUNT = 5;
const STORAGE_KEY = "hk_reviews";

const SEED_REVIEWS = [
  {
    _id: "seed-1",
    name: "Ahmed Al Mansoori",
    rating: 5,
    comment:
      "Excellent chilled water and HVAC installation at our Ras Al Khor facility. Professional, on-time and well documented.",
    createdAt: "2026-04-12T10:00:00Z",
  },
  {
    _id: "seed-2",
    name: "Corodex Project Team",
    rating: 5,
    comment:
      "Reliable electromechanical and cable termination work. Their team mobilized fast and quality was top notch.",
    createdAt: "2026-03-28T09:30:00Z",
  },
  {
    _id: "seed-3",
    name: "Sara Ibrahim",
    rating: 4,
    comment:
      "Did our underground water tank cleaning and disinfection. Clean process and water test report provided.",
    createdAt: "2026-03-05T14:15:00Z",
  },
  {
    _id: "seed-4",
    name: "Rajesh Kumar",
    rating: 5,
    comment:
      "Road base and asphalt parking works completed neatly, including line marking and wheel stoppers. Highly recommended.",
    createdAt: "2026-02-18T11:45:00Z",
  },
  {
    _id: "seed-5",
    name: "Fatima Noor",
    rating: 5,
    comment:
      "Great plumbing and false ceiling work for our office fit-out. Tidy team and fair pricing.",
    createdAt: "2026-01-30T08:20:00Z",
  },
  {
    _id: "seed-6",
    name: "Omar Sheikh",
    rating: 4,
    comment:
      "DDC panel and BMS integration handled professionally. Good follow-up after commissioning.",
    createdAt: "2026-01-10T16:00:00Z",
  },
];

function Stars({ value, size = 16, onChange, interactive = false }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => {
        const active = (hover || value) >= n;
        return (
          <button
            key={n}
            type={interactive ? "button" : undefined}
            disabled={!interactive}
            onMouseEnter={() => interactive && setHover(n)}
            onMouseLeave={() => interactive && setHover(0)}
            onClick={() => interactive && onChange?.(n)}
            className={interactive ? "cursor-pointer p-0.5" : "cursor-default"}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
          >
            <Star
              size={size}
              className={active ? "text-[#f5b301]" : "text-gray-300"}
              fill={active ? "#f5b301" : "none"}
            />
          </button>
        );
      })}
    </div>
  );
}

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
}

function formatDate(d) {
  try {
    return new Date(d).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

function ReviewCard({ r, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: (i % VISIBLE_COUNT) * 0.06 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow p-6 relative border border-gray-100"
    >
      <Quote className="absolute top-5 right-5 text-[#0b3d91]/10" size={40} />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0b3d91] to-[#1d6fff] text-white flex items-center justify-center font-bold text-sm shadow">
          {initials(r.name)}
        </div>
        <div>
          <div className="font-bold text-gray-900 text-sm">{r.name}</div>
          <div className="text-[11px] text-gray-400">{formatDate(r.createdAt)}</div>
        </div>
      </div>
      <Stars value={r.rating} />
      <p className="text-sm text-gray-600 mt-3 leading-relaxed">{r.comment}</p>
    </motion.div>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [showAll, setShowAll] = useState(false);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [feedback, setFeedback] = useState(null);

  // Load from localStorage (or seed) on first mount.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) {
          setReviews(parsed);
          return;
        }
      }
    } catch {
      /* ignore */
    }
    setReviews(SEED_REVIEWS);
  }, []);

  // Persist whenever reviews change.
  useEffect(() => {
    if (reviews.length) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
      } catch {
        /* ignore */
      }
    }
  }, [reviews]);

  const { average, total } = useMemo(() => {
    if (!reviews.length) return { average: 0, total: 0 };
    const sum = reviews.reduce((a, r) => a + (Number(r.rating) || 0), 0);
    return { average: sum / reviews.length, total: reviews.length };
  }, [reviews]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback(null);
    if (!name.trim() || !comment.trim() || !rating) {
      setFeedback({ type: "error", msg: "Please add your name, a rating and a comment." });
      return;
    }
    const review = {
      _id: `r-${Date.now()}`,
      name: name.trim(),
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [review, ...prev]);
    setName("");
    setRating(0);
    setComment("");
    setFeedback({ type: "success", msg: "Thank you! Your review has been posted." });
  };

  const visible = reviews.slice(0, VISIBLE_COUNT);

  return (
    <section id="reviews" className="relative py-20 sm:py-28 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(11,61,145,0.06),transparent_55%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-[#e63946]/10 text-[#e63946] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            CLIENT REVIEWS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          {total > 0 && (
            <div className="flex items-center justify-center gap-3">
              <Stars value={Math.round(average)} size={20} />
              <span className="text-gray-700 font-semibold">{average.toFixed(1)}</span>
              <span className="text-gray-400 text-sm">
                based on {total} review{total > 1 ? "s" : ""}
              </span>
            </div>
          )}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Review form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-24 bg-gradient-to-br from-[#0b3d91] to-[#1d6fff] text-white rounded-3xl p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center gap-2 mb-1 text-lg font-bold">
              <MessageSquarePlus size={20} /> Leave a Review
            </div>
            <p className="text-blue-100 text-sm mb-5">
              Share your experience working with us.
            </p>

            <label className="block text-sm font-medium mb-1.5">Your Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ahmed Khan"
              className="w-full rounded-xl px-4 py-2.5 mb-4 text-gray-900 bg-white/95 outline-none focus:ring-2 focus:ring-[#f5b301]"
            />

            <label className="block text-sm font-medium mb-1.5">Your Rating</label>
            <div className="bg-white/10 rounded-xl px-3 py-2.5 mb-4 inline-flex">
              <Stars value={rating} onChange={setRating} interactive size={26} />
            </div>

            <label className="block text-sm font-medium mb-1.5">Your Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              placeholder="Tell us about the service you received..."
              className="w-full rounded-xl px-4 py-2.5 mb-4 text-gray-900 bg-white/95 outline-none focus:ring-2 focus:ring-[#f5b301] resize-none"
            />

            {feedback && (
              <div
                className={`text-sm rounded-lg px-3 py-2 mb-4 ${
                  feedback.type === "success"
                    ? "bg-green-500/20 text-green-50"
                    : "bg-red-500/20 text-red-50"
                }`}
              >
                {feedback.msg}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#f5b301] hover:bg-[#ffc722] text-[#0b3d91] font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <Send size={16} /> Submit Review
            </button>
          </motion.form>

          {/* Review list (first 5) */}
          <div className="lg:col-span-2">
            {reviews.length === 0 ? (
              <div className="text-center py-20 text-gray-500 bg-gray-50 rounded-2xl">
                No reviews yet — be the first to leave one!
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-6">
                  {visible.map((r, i) => (
                    <ReviewCard key={r._id || i} r={r} i={i} />
                  ))}
                </div>

                {reviews.length > VISIBLE_COUNT && (
                  <div className="text-center mt-8">
                    <button
                      onClick={() => setShowAll(true)}
                      className="inline-flex items-center gap-2 bg-[#0b3d91] hover:bg-[#082b66] text-white font-semibold px-7 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
                    >
                      View More Reviews ({reviews.length})
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Popup with ALL reviews */}
      <AnimatePresence>
        {showAll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAll(false)}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-gradient-to-r from-[#0b3d91] to-[#1d6fff] text-white">
                <div>
                  <div className="font-bold text-lg">All Client Reviews</div>
                  <div className="flex items-center gap-2 text-sm text-blue-100">
                    <Stars value={Math.round(average)} size={15} />
                    {average.toFixed(1)} · {total} reviews
                  </div>
                </div>
                <button
                  onClick={() => setShowAll(false)}
                  className="hover:bg-white/20 rounded-full p-2 transition-colors"
                  aria-label="Close"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="overflow-y-auto p-5 sm:p-6 grid sm:grid-cols-2 gap-5 bg-gray-50">
                {reviews.map((r, i) => (
                  <div
                    key={r._id || i}
                    className="bg-white rounded-2xl shadow p-5 border border-gray-100"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0b3d91] to-[#1d6fff] text-white flex items-center justify-center font-bold text-xs shadow">
                        {initials(r.name)}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm">{r.name}</div>
                        <div className="text-[11px] text-gray-400">{formatDate(r.createdAt)}</div>
                      </div>
                    </div>
                    <Stars value={r.rating} size={14} />
                    <p className="text-sm text-gray-600 mt-2 leading-relaxed">{r.comment}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
