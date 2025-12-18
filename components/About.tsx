'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUsers, FaAward, FaHeart } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation on scroll
      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
        y: 50,
        opacity: 0,
      });

      // Stats counter animation
      const statNumbers = statsRef.current?.querySelectorAll('.stat-number');
      statNumbers?.forEach((stat) => {
        const target = parseInt(stat.getAttribute('data-target') || '0');
        gsap.from(stat, {
          scrollTrigger: {
            trigger: stat,
            start: 'top 80%',
          },
          textContent: 0,
          duration: 2,
          ease: 'power1.out',
          snap: { textContent: 1 },
          onUpdate: function() {
            stat.textContent = Math.ceil(gsap.getProperty(stat, 'textContent') as number).toString();
          },
        });
      });

      // Features stagger animation
      gsap.from(featuresRef.current?.children || [], {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'back.out(1.7)',
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: <FaGraduationCap className="text-5xl" />,
      title: 'Quality Education',
      description: 'Comprehensive curriculum designed for holistic child development',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <FaUsers className="text-5xl" />,
      title: 'Expert Teachers',
      description: 'Highly qualified and experienced educators passionate about teaching',
      color: 'from-pink-500 to-orange-500',
    },
    {
      icon: <FaAward className="text-5xl" />,
      title: 'Award Winning',
      description: 'Recognized excellence in early childhood education',
      color: 'from-orange-500 to-yellow-500',
    },
    {
      icon: <FaHeart className="text-5xl" />,
      title: 'Care & Safety',
      description: 'Safe, nurturing environment where children thrive',
      color: 'from-red-500 to-pink-500',
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="relative py-20 bg-white overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.3, 1] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-to-br from-orange-200 to-yellow-200 rounded-full opacity-20 blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-bold text-sm mb-4"
          >
            About Us
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
              Why Choose
            </span>
            <br />
            <span className="text-gray-800">GenX Vision System?</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We provide a nurturing environment where children discover, learn, and grow through play-based education and creative exploration.
          </p>
        </div>

        {/* Stats Grid */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { number: 565, label: 'Happy Students', suffix: '+' },
            { number: 45, label: 'Expert Teachers', suffix: '+' },
            { number: 20, label: 'Years Experience', suffix: '+' },
            { number: 15, label: 'Programs', suffix: '' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100 text-center"
            >
              <div className="text-4xl font-bold mb-2">
                <span className="stat-number bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent" data-target={stat.number}>
                  0
                </span>
                <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">{stat.suffix}</span>
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Features Grid */}
        <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 h-full transition-all duration-300 group-hover:shadow-2xl">
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
