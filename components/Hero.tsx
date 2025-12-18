'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaHeart, FaCloud } from 'react-icons/fa';
import { GiButterfly } from 'react-icons/gi';
import { IoSparkles } from 'react-icons/io5';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const illustrationRef = useRef<HTMLDivElement>(null);
  const cloud1Ref = useRef<HTMLDivElement>(null);
  const cloud2Ref = useRef<HTMLDivElement>(null);
  const star1Ref = useRef<HTMLDivElement>(null);
  const star2Ref = useRef<HTMLDivElement>(null);
  const star3Ref = useRef<HTMLDivElement>(null);
  const butterfly1Ref = useRef<HTMLDivElement>(null);
  const butterfly2Ref = useRef<HTMLDivElement>(null);
  const sparkle1Ref = useRef<HTMLDivElement>(null);
  const sparkle2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Badge animation
      tl.from(badgeRef.current, {
        scale: 0,
        rotation: -180,
        opacity: 0,
        duration: 1.2,
        ease: 'back.out(1.7)',
      });

      // Heading animation with split effect
      tl.from(headingRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
      }, '-=0.6');

      // Description animation
      tl.from(descriptionRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
      }, '-=0.8');

      // Stats animation
      tl.from(statsRef.current?.children || [], {
        y: 30,
        opacity: 0,
        scale: 0.8,
        stagger: 0.2,
        duration: 0.9,
        ease: 'back.out(1.7)',
      }, '-=0.5');

      // Buttons animation
      tl.from(buttonsRef.current?.children || [], {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
      }, '-=0.5');

      // Illustration animation
      if (illustrationRef.current) {
        tl.from(illustrationRef.current, {
          scale: 0,
          rotation: 180,
          opacity: 0,
          duration: 1.6,
          ease: 'elastic.out(1, 0.5)',
        }, '-=1.2');
      }

      // Continuous cloud animations
      gsap.to(cloud1Ref.current, {
        x: '200vw',
        duration: 40,
        repeat: -1,
        ease: 'none',
      });

      gsap.to(cloud2Ref.current, {
        x: '-200vw',
        duration: 50,
        repeat: -1,
        ease: 'none',
      });

      // Stars twinkling and floating
      [star1Ref, star2Ref, star3Ref].forEach((ref, index) => {
        gsap.to(ref.current, {
          y: -30,
          rotation: 360,
          scale: 1.2,
          duration: 3 + index,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Butterflies flying animation
      gsap.to(butterfly1Ref.current, {
        x: 100,
        y: -50,
        rotation: 15,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(butterfly2Ref.current, {
        x: -80,
        y: 40,
        rotation: -15,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Sparkles rotation and scale
      gsap.to(sparkle1Ref.current, {
        rotation: 360,
        scale: 1.5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });

      gsap.to(sparkle2Ref.current, {
        rotation: -360,
        scale: 1.3,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });

      // Parallax scroll effect
      gsap.to(heroRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 200,
        opacity: 0.5,
        ease: 'none',
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-orange-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Clouds */}
        <div ref={cloud1Ref} className="absolute top-10 -left-32">
          <FaCloud className="text-white/40 text-8xl" />
        </div>
        <div ref={cloud2Ref} className="absolute top-32 -right-32">
          <FaCloud className="text-white/30 text-6xl" />
        </div>

        {/* Stars */}
        <div ref={star1Ref} className="absolute top-20 left-20 text-yellow-400 text-4xl">
          <FaStar className="drop-shadow-lg" />
        </div>
        <div ref={star2Ref} className="absolute top-40 right-32 text-pink-400 text-3xl">
          <FaStar className="drop-shadow-lg" />
        </div>
        <div ref={star3Ref} className="absolute bottom-40 left-32 text-purple-400 text-5xl">
          <FaStar className="drop-shadow-lg" />
        </div>

        {/* Sparkles */}
        <div ref={sparkle1Ref} className="absolute top-1/4 left-1/4 text-orange-400 text-2xl">
          <IoSparkles />
        </div>
        <div ref={sparkle2Ref} className="absolute bottom-1/3 right-1/4 text-pink-400 text-3xl">
          <IoSparkles />
        </div>

        {/* Butterflies */}
        <div ref={butterfly1Ref} className="absolute top-1/3 right-20 text-purple-500 text-4xl">
          <GiButterfly />
        </div>
        <div ref={butterfly2Ref} className="absolute bottom-1/4 left-20 text-pink-500 text-3xl">
          <GiButterfly />
        </div>

        {/* Hearts with motion */}
        <motion.div
          animate={{ y: [0, -20, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-10 text-red-400 text-3xl"
        >
          <FaHeart className="drop-shadow-lg" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-40 text-pink-400 text-4xl"
        >
          <FaHeart className="drop-shadow-lg" />
        </motion.div>

        {/* Colorful Circles */}
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full opacity-20 blur-2xl"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.3, 1] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-20 w-40 h-40 bg-gradient-to-br from-orange-300 to-yellow-300 rounded-full opacity-20 blur-3xl"
        />
      </div>

      {/* Main Hero Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
          {/* Left Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div ref={badgeRef} className="inline-block">
              <div className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2">
                <IoSparkles className="text-yellow-200" />
                <span>20+ Years of Excellence</span>
              </div>
            </div>

            {/* Main Heading */}
            <h1 ref={headingRef} className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                Where Little
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Minds Grow
              </span>
              <br />
              <span className="text-gray-800">Bigger Dreams!</span>
            </h1>

            {/* Description */}
            <p ref={descriptionRef} className="text-gray-700 text-lg md:text-xl leading-relaxed">
              Nurturing young minds with quality education, creative learning, and endless fun.
              Join our family of <span className="font-bold text-pink-600">565+ happy students</span> and
              <span className="font-bold text-purple-600"> 45+ dedicated teachers</span>.
            </p>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-4 pt-4">
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                  565+
                </div>
                <div className="text-sm text-gray-600 font-medium">Students</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
                  45+
                </div>
                <div className="text-sm text-gray-600 font-medium">Teachers</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
                  20+
                </div>
                <div className="text-sm text-gray-600 font-medium">Years</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div ref={buttonsRef} className="flex flex-wrap gap-4 pt-4">
              <motion.a
                href="#enroll"
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(236, 72, 153, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Enroll Your Child
              </motion.a>
              <motion.a
                href="#programs"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-purple-200"
              >
                Our Programs
              </motion.a>
            </div>
          </div>

          {/* Right Content - Illustration Area */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-[600px]">
              {/* Main Illustration Placeholder */}
              <div ref={illustrationRef} className="absolute inset-0 flex items-center justify-center">
                <div className="w-96 h-96 bg-gradient-to-br from-white/50 to-white/30 backdrop-blur-lg rounded-full shadow-2xl flex items-center justify-center relative overflow-hidden">
                  {/* Animated gradient border */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 opacity-30 blur-xl"
                  />
                  <div className="text-center space-y-4 z-10">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-8xl filter drop-shadow-2xl"
                    >
                      🎓
                    </motion.div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                      Your Child&apos;s Future
                    </div>
                    <div className="text-lg text-gray-600 font-medium">Starts Here!</div>
                  </div>
                </div>
              </div>

              {/* Floating Elements around illustration */}
              <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-20 -left-10 text-6xl filter drop-shadow-xl"
              >
                📚
              </motion.div>
              <motion.div
                animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-40 -right-10 text-6xl filter drop-shadow-xl"
              >
                🎨
              </motion.div>
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute bottom-40 -left-10 text-6xl filter drop-shadow-xl"
              >
                🎵
              </motion.div>
              <motion.div
                animate={{ y: [0, 15, 0], rotate: [0, -15, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
                className="absolute bottom-20 -right-10 text-6xl filter drop-shadow-xl"
              >
                ⚽
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
