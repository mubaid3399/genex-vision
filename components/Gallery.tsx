'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(gridRef.current?.children || [], {
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
        },
        scale: 0.8,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'back.out(1.7)',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Placeholder gallery items with emojis
  const galleryItems = [
    { emoji: '🎨', title: 'Art Class', category: 'Arts', color: 'from-pink-400 to-rose-400' },
    { emoji: '📚', title: 'Reading Time', category: 'Education', color: 'from-blue-400 to-cyan-400' },
    { emoji: '🎵', title: 'Music Lesson', category: 'Music', color: 'from-purple-400 to-violet-400' },
    { emoji: '⚽', title: 'Sports Day', category: 'Sports', color: 'from-green-400 to-emerald-400' },
    { emoji: '🎭', title: 'Drama Activity', category: 'Arts', color: 'from-orange-400 to-amber-400' },
    { emoji: '🧪', title: 'Science Fun', category: 'Education', color: 'from-teal-400 to-cyan-400' },
    { emoji: '🎪', title: 'Annual Function', category: 'Events', color: 'from-red-400 to-pink-400' },
    { emoji: '🏆', title: 'Awards Day', category: 'Events', color: 'from-yellow-400 to-orange-400' },
  ];

  return (
    <section id="gallery" ref={sectionRef} className="relative py-20 bg-white overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 30, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.3, 1] }}
          transition={{ duration: 40, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-200 to-yellow-200 rounded-full opacity-20 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-bold text-sm mb-4"
          >
            Our Gallery
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
              Capturing Moments
            </span>
            <br />
            <span className="text-gray-800">Of Joy & Learning</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our vibrant learning environment and see the joy on our students&apos; faces.
          </p>
        </div>

        {/* Gallery Grid */}
        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(index)}
              className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg"
            >
              <div className={`aspect-square bg-gradient-to-br ${item.color} p-8 flex flex-col items-center justify-center transition-all duration-300 group-hover:scale-110`}>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-8xl mb-4"
                >
                  {item.emoji}
                </motion.div>
                <h3 className="text-white font-bold text-xl text-center">
                  {item.title}
                </h3>
                <span className="text-white/80 text-sm mt-2">
                  {item.category}
                </span>
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold text-lg">View</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white font-bold px-10 py-4 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            View Full Gallery
          </motion.button>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm p-3 rounded-full text-white hover:bg-white/20 transition-all"
            >
              <FaTimes className="text-2xl" />
            </motion.button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className={`bg-gradient-to-br ${galleryItems[selectedImage].color} p-16 rounded-3xl max-w-2xl w-full`}
            >
              <div className="text-center text-9xl mb-6">
                {galleryItems[selectedImage].emoji}
              </div>
              <h3 className="text-white font-bold text-3xl text-center mb-2">
                {galleryItems[selectedImage].title}
              </h3>
              <p className="text-white/80 text-center text-lg">
                {galleryItems[selectedImage].category}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
