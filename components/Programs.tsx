'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaPaintBrush, FaMusic, FaFootballBall, FaBook, FaCalculator, FaTheaterMasks } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Programs = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cards animation
      gsap.from(cardsRef.current?.children || [], {
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 80%',
        },
        y: 100,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const programs = [
    {
      icon: <FaPaintBrush />,
      title: 'Arts & Crafts',
      age: '3-5 years',
      description: 'Creative expression through painting, drawing, and hands-on art projects.',
      color: 'from-pink-500 to-rose-500',
      emoji: '🎨',
    },
    {
      icon: <FaMusic />,
      title: 'Music & Dance',
      age: '2-6 years',
      description: 'Rhythm, movement, and musical exploration to develop coordination and creativity.',
      color: 'from-purple-500 to-indigo-500',
      emoji: '🎵',
    },
    {
      icon: <FaFootballBall />,
      title: 'Sports & PE',
      age: '4-6 years',
      description: 'Physical activities and team sports for health, fitness, and teamwork.',
      color: 'from-orange-500 to-amber-500',
      emoji: '⚽',
    },
    {
      icon: <FaBook />,
      title: 'Language Arts',
      age: '3-5 years',
      description: 'Reading, writing, and communication skills development.',
      color: 'from-blue-500 to-cyan-500',
      emoji: '📚',
    },
    {
      icon: <FaCalculator />,
      title: 'Mathematics',
      age: '1-6 years',
      description: 'Number sense, counting, and early math concepts through play.',
      color: 'from-green-500 to-emerald-500',
      emoji: '🔢',
    },
    {
      icon: <FaTheaterMasks />,
      title: 'Drama & Theater',
      age: '4-6 years',
      description: 'Role-play and storytelling to boost confidence and imagination.',
      color: 'from-violet-500 to-purple-500',
      emoji: '🎭',
    },
  ];

  return (
    <section id="programs" ref={sectionRef} className="relative py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 left-10 text-6xl opacity-20"
        >
          🌟
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute top-40 right-20 text-6xl opacity-20"
        >
          ⭐
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-20 left-1/4 text-6xl opacity-20"
        >
          ✨
        </motion.div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-block bg-gradient-to-r from-orange-500 to-pink-500 text-white px-6 py-2 rounded-full font-bold text-sm mb-4"
          >
            Our Programs
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-600 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Learning Through
            </span>
            <br />
            <span className="text-gray-800">Play & Discovery</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Our diverse programs are designed to nurture every aspect of your child&apos;s development through engaging, age-appropriate activities.
          </p>
        </div>

        {/* Programs Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03, y: -10 }}
              className="group relative"
            >
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 h-full transition-all duration-300 group-hover:shadow-2xl overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${program.color} opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`} />

                {/* Emoji Decoration */}
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-6xl mb-4"
                >
                  {program.emoji}
                </motion.div>

                {/* Icon Badge */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${program.color} text-white text-2xl mb-4`}>
                  {program.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {program.title}
                </h3>
                <div className="inline-block bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-600 mb-4">
                  Ages: {program.age}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {program.description}
                </p>

                {/* Learn More Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full bg-gradient-to-r ${program.color} text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white font-bold px-10 py-4 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Enroll Your Child Today
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Programs;
