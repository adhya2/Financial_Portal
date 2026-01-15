import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '../data';

const Testimonials = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(3);

  const gap = 32; // gap between cards

  // cardWidth depends on containerWidth and cardsVisible
  const cardWidth = containerWidth
    ? (containerWidth - gap * (cardsVisible - 1)) / cardsVisible
    : 0;

  // Update container width and number of cards visible based on window size
  useEffect(() => {
    const updateSizes = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setContainerWidth(width);

        // Set cards visible based on width breakpoints
        if (width < 640) {
          setCardsVisible(1); // mobile: 1 card
        } else if (width < 1024) {
          setCardsVisible(2); // tablet: 2 cards
        } else {
          setCardsVisible(3); // desktop: 3 cards
        }
      }
    };

    updateSizes();

    window.addEventListener('resize', updateSizes);
    return () => window.removeEventListener('resize', updateSizes);
  }, []);

  const onScroll = () => {
    if (containerRef.current) {
      setScrollLeft(containerRef.current.scrollLeft);
    }
  };

  // Auto-scroll interval every 3 seconds, scroll by one card width + gap
  useEffect(() => {
    if (!cardWidth) return;

    const interval = setInterval(() => {
      if (containerRef.current) {
        const maxScrollLeft =
          containerRef.current.scrollWidth - containerRef.current.clientWidth;
        let newScrollLeft = containerRef.current.scrollLeft + cardWidth + gap;

        if (newScrollLeft > maxScrollLeft) {
          newScrollLeft = 0;
        }

        containerRef.current.scrollTo({
          left: newScrollLeft,
          behavior: 'smooth',
        });

        setScrollLeft(newScrollLeft);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [cardWidth]);

  // Scale cards slightly if near center of container
  const getScale = (index: number) => {
    const center = scrollLeft + containerWidth / 2;
    const cardCenter = index * (cardWidth + gap) + cardWidth / 2;
    const distance = Math.abs(center - cardCenter);
    return distance < cardWidth / 2 ? 1.05 : 1;
  };

  return (
    <section className="min-h-screen py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
          >
            Client Testimonials
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-xl text-gray-600"
          >
            What our clients say about our services
          </motion.p>
        </div>

        {/* Scroll container */}
        <div
          ref={containerRef}
          onScroll={onScroll}
          className="relative w-full overflow-x-auto scroll-smooth hide-scrollbar"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          <div
            className="flex"
            style={{
              gap: `${gap}px`,
              width: (cardWidth + gap) * testimonials.length - gap, // total width minus last gap
              paddingLeft: '4px',
              paddingRight: '4px',
            }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                animate={{ scale: getScale(index) }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow flex-shrink-0"
                style={{
                  width: cardWidth,
                  scrollSnapAlign: 'center',
                }}
              >
                <div className="p-6 sm:p-8">
                  {/* User info */}
                  <div className="flex items-center mb-6">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {testimonial.name}
                      </h3>
                      <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    </div>
                  </div>

                  {/* Rating stars */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>

                  {/* Testimonial content */}
                  <blockquote className="text-gray-600 italic text-sm sm:text-base">
                    "{testimonial.content}"
                  </blockquote>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Hide scrollbar styles */}
      <style>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
