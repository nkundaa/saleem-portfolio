import React, { useState } from 'react';
import { Star, MessageSquare, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const initialReviews = [
  { id: 1, name: "Marcus Chen", role: "Creative Director", text: "Saleem has an incredible eye for light. His ability to turn a mundane street corner into a cinematic masterpiece is unparalleled.", rating: 5 },
  { id: 2, name: "Sarah Jenkins", role: "Journalist", text: "Working with Saleem was a breeze. He captured the essence of my story through his portraits in a way I didn't think possible.", rating: 5 },
  { id: 3, name: "David Kim", role: "Art Collector", text: "The print quality and the perspective in his 'Urban Midnight' series are simply breathtaking. A true artist.", rating: 4 }
];

const Reviews = () => {
  const [reviews, setReviews] = useState(initialReviews);
  const [formData, setFormData] = useState({ name: '', role: '', text: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const newReview = {
        id: Date.now(),
        ...formData
      };
      setReviews([newReview, ...reviews]);
      setFormData({ name: '', role: '', text: '', rating: 5 });
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  return (
    <section id="reviews" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Client Feedback</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Your feedback helps me grow and continue telling stories through my lens. 
            Feel free to leave a review of our work together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Reviews List */}
          <div className="space-y-6">
            <AnimatePresence>
              {reviews.map((review) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-zinc-700'}`} />
                    ))}
                  </div>
                  <p className="text-gray-300 italic mb-4">"{review.text}"</p>
                  <div>
                    <h4 className="text-white font-semibold">{review.name}</h4>
                    <p className="text-xs text-zinc-500">{review.role}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Review Form */}
          <div className="bg-white p-8 rounded-3xl shadow-2xl h-fit sticky top-24">
            <h3 className="text-2xl font-bold text-black mb-6 flex items-center gap-2">
              <MessageSquare className="w-6 h-6" />
              Leave a Review
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-zinc-100 border-none rounded-xl focus:ring-2 focus:ring-black outline-none text-black"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-zinc-500">Role / Company</label>
                  <input 
                    type="text" 
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    placeholder="Freelancer"
                    className="w-full px-4 py-3 bg-zinc-100 border-none rounded-xl focus:ring-2 focus:ring-black outline-none text-black"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-zinc-500">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({...formData, rating: star})}
                      className="transition-transform hover:scale-125"
                    >
                      <Star className={`w-6 h-6 ${star <= formData.rating ? 'text-yellow-500 fill-yellow-500' : 'text-zinc-300'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-zinc-500">Your Experience</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.text}
                  onChange={(e) => setFormData({...formData, text: e.target.value})}
                  placeholder="Tell me about your experience..."
                  className="w-full px-4 py-3 bg-zinc-100 border-none rounded-xl focus:ring-2 focus:ring-black outline-none text-black resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-black text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : (
                  <>
                    Submit Review
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              {showSuccess && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-600 text-center text-sm font-medium"
                >
                  Thank you! Your review has been posted.
                </motion.p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
