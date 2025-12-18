'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaBus, FaShieldAlt, FaUserGraduate, FaTrophy, FaLaptop, FaAppleAlt } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(featuresRef.current?.children || [], {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 80%',
        },
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: <FaBus />,
      title: 'Transportation',
      description: 'Safe and reliable bus service with experienced drivers and GPS tracking.',
      color: 'from-blue-500 to-cyan-500',
      emoji: '🚌',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Safety First',
      description: 'CCTV monitoring, secure premises, and trained staff for complete child safety.',
      color: 'from-green-500 to-emerald-500',
      emoji: '🛡️',
    },
    {
      icon: <FaUserGraduate />,
      title: 'Qualified Teachers',
      description: '45+ certified educators with specialized training in early childhood education.',
      color: 'from-purple-500 to-violet-500',
      emoji: '👨‍🏫',
    },
    {
      icon: <FaTrophy />,
      title: 'Award Winning',
      description: 'Recognized for excellence with multiple awards in educational innovation.',
      color: 'from-yellow-500 to-orange-500',
      emoji: '🏆',
    },
    {
      icon: <FaLaptop />,
      title: 'Modern Facilities',
      description: 'State-of-the-art classrooms with smart boards and digital learning tools.',
      color: 'from-pink-500 to-rose-500',
      emoji: '💻',
    },
    {
      icon: <FaAppleAlt />,
      title: 'Healthy Meals',
      description: 'Nutritious meals and snacks prepared fresh daily in our hygienic kitchen.',
      color: 'from-red-500 to-pink-500',
      emoji: '🍎',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            className="absolute text-2xl opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            {['⭐', '✨', '🌟', '💫'][Math.floor(Math.random() * 4)]}
          </motion.div>
        ))}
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
            Why Choose Us
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
              Amazing Features
            </span>
            <br />
            <span className="text-gray-800">That Make Us Special</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We go above and beyond to provide the best environment for your child&apos;s growth and development.
          </p>
        </div>

        {/* Features Grid */}
        <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100 h-full overflow-hidden transition-all duration-300 hover:shadow-2xl">
                {/* Background Gradient */}
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${feature.color} opacity-5 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500`} />

                {/* Emoji Decoration */}
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-6xl mb-4 relative z-10"
                >
                  {feature.emoji}
                </motion.div>

                {/* Icon Badge */}
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} text-white text-3xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-800 mb-3 relative z-10">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed relative z-10">
                  {feature.description}
                </p>

                {/* Hover Effect Line */}
                <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 rounded-3xl p-8 shadow-2xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            <div>
              <div className="text-4xl font-bold mb-2">565+</div>
              <div className="text-white/90">Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">45+</div>
              <div className="text-white/90">Teachers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">20+</div>
              <div className="text-white/90">Years</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-white/90">Satisfaction</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
