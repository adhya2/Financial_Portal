import { motion } from 'framer-motion';
import { ArrowRight, Shield, LineChart, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { lazy, Suspense } from 'react';

// Lazy load components for better performance
const Services = lazy(() => import('./Services'));
const Testimonials = lazy(() => import('./Testimonials'));
const SuccessStories = lazy(() => import('./SuccessStories'));

// Loading component for lazy-loaded sections
const SectionLoader = () => (
  <div className="flex justify-center items-center py-20">
    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"></div>
  </div>
);

const Home = () => {
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative hero-height flex items-center content-visibility-auto"
      >
        <div className="absolute inset-0 z-0">
          <picture>
            <source 
              media="(max-width: 640px)" 
              srcSet="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=75&fm=webp" 
            />
            <source 
              media="(max-width: 1024px)" 
              srcSet="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&fm=webp" 
            />
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=85&fm=webp"
              alt="Financial District"
              className="image-optimized"
              loading="eager"
              decoding="async"
            />
          </picture>
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white space-y-responsive"
          >
            <h1 className="heading-responsive font-bold text-balance">
              Building Wealth Through
              <br className="hidden sm:block" />
              <span className="block sm:inline"> Strategic Financial Planning</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-200 max-w-3xl mx-auto text-balance">
              Your trusted partner in achieving financial freedom and securing your future
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link
                to="/services"
                className="btn btn-primary px-6 py-3 text-base sm:text-lg focus-visible"
                aria-label="Explore our financial services"
              >
                Explore Our Services
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="btn bg-white hover:bg-gray-100 text-gray-900 px-6 py-3 text-base sm:text-lg focus-visible"
                aria-label="Contact us for consultation"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        ref={statsRef}
        className="section-padding bg-white content-visibility-auto"
        aria-label="Company statistics"
      >
        <div className="container-responsive">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {statsInView && (
              <>
                <div className="text-center fade-in">
                  <Shield className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 mx-auto mb-4" aria-hidden="true" />
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                    <CountUp
                      end={1}
                      prefix="₹"
                      suffix="Cr+"
                      duration={1}
                    />
                  </div>
                  <p className="text-responsive text-gray-600">Assets Under Management</p>
                </div>
                <div className="text-center fade-in" style={{ animationDelay: '0.2s' }}>
                  <Users className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 mx-auto mb-4" aria-hidden="true" />
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                    <CountUp
                      end={100}
                      suffix="+"
                      duration={2.5}
                    />
                  </div>
                  <p className="text-responsive text-gray-600">Happy Clients</p>
                </div>
                <div className="text-center fade-in sm:col-span-2 lg:col-span-1" style={{ animationDelay: '0.4s' }}>
                  <LineChart className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 mx-auto mb-4" aria-hidden="true" />
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                    <CountUp
                      end={16}
                      suffix="%"
                      duration={2.5}
                      decimals={1}
                    />
                  </div>
                  <p className="text-responsive text-gray-600">Average Annual Returns</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Lazy loaded sections */}
      <Suspense fallback={<SectionLoader />}>
        <Services />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <Testimonials />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <SuccessStories />
      </Suspense>
    </div>
  );
};

export default Home;
