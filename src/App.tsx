import { useState, useEffect } from 'react';
import { 
  Dog, 
  Cat, 
  Bird, 
  Fish, 
  ShoppingBag, 
  Phone, 
  Mail, 
  MapPin, 
  Scissors, 
  Stethoscope, 
  GraduationCap, 
  HeartPulse, 
  Menu, 
  X, 
  ShoppingCart,
  ChevronRight,
  Star,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    { 
      name: 'Premium Dog Food', 
      price: '₹899', 
      icon: <Dog className="w-8 h-8 text-orange-500" />,
      image: 'https://picsum.photos/seed/dogfood/400/300',
      rating: 4.8
    },
    { 
      name: 'Cat Scratcher Toy', 
      price: '₹499', 
      icon: <Cat className="w-8 h-8 text-sky-500" />,
      image: 'https://picsum.photos/seed/cattoy/400/300',
      rating: 4.5
    },
    { 
      name: 'Bird Cage', 
      price: '₹1,299', 
      icon: <Bird className="w-8 h-8 text-yellow-500" />,
      image: 'https://picsum.photos/seed/birdcage/400/300',
      rating: 4.7
    },
    { 
      name: 'Fish Tank', 
      price: '₹2,499', 
      icon: <Fish className="w-8 h-8 text-blue-500" />,
      image: 'https://picsum.photos/seed/fishtank/400/300',
      rating: 4.9
    },
  ];

  const services = [
    { name: 'Pet Grooming', icon: <Scissors className="w-6 h-6" />, color: 'bg-pink-100 text-pink-600' },
    { name: 'Vaccination', icon: <HeartPulse className="w-6 h-6" />, color: 'bg-red-100 text-red-600' },
    { name: 'Pet Training', icon: <GraduationCap className="w-6 h-6" />, color: 'bg-green-100 text-green-600' },
    { name: 'Vet Consultation', icon: <Stethoscope className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
  ];

  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-orange-200">
      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="bg-orange-500 p-2 rounded-xl text-white">
              <ShoppingBag size={24} />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Paws & Tails</h1>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            {['Home', 'Shop', 'Services', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="hover:text-orange-500 transition-colors"
              >
                {item}
              </a>
            ))}
            <button 
              onClick={addToCart}
              className="relative p-2 hover:bg-stone-100 rounded-full transition-colors"
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button onClick={addToCart} className="relative p-2">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 hover:bg-stone-100 rounded-full transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col space-y-6 text-2xl font-semibold">
              {['Home', 'Shop', 'Services', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex justify-between items-center border-b border-stone-100 pb-4"
                >
                  {item}
                  <ChevronRight size={24} className="text-stone-300" />
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-orange-50 rounded-l-[100px] hidden lg:block" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 text-sm font-bold rounded-full mb-6">
              Best Pet Care in Town
            </span>
            <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
              Everything Your <span className="text-orange-500">Pet Needs</span> in One Place
            </h2>
            <p className="text-lg text-stone-600 mb-10 max-w-lg leading-relaxed">
              From premium nutrition to expert grooming and veterinary care. We provide everything to keep your furry friends happy and healthy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-orange-200 hover:bg-orange-600 hover:-translate-y-1 transition-all">
                Shop Now
              </button>
              <button className="bg-white border-2 border-stone-200 text-stone-800 px-8 py-4 rounded-2xl font-bold hover:bg-stone-50 transition-all">
                Our Services
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i+10}`} 
                    alt="User" 
                    className="w-10 h-10 rounded-full border-2 border-white"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-yellow-400 mb-0.5">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-stone-500 font-medium">Trusted by 2,000+ pet owners</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&q=80&w=800" 
                alt="Happy Dog" 
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-200 rounded-full -z-10 blur-2xl opacity-60" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-orange-200 rounded-full -z-10 blur-3xl opacity-60" />
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-8 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3"
            >
              <div className="bg-green-100 p-2 rounded-xl text-green-600">
                <HeartPulse size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Health Care</p>
                <p className="font-bold">100% Safe</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Best Selling Products</h3>
            <p className="text-stone-500 max-w-md">Quality products curated for your pet's specific needs and preferences.</p>
          </div>
          <button className="text-orange-500 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Products <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl p-5 border border-stone-100 hover:shadow-2xl hover:shadow-stone-200/50 transition-all duration-300"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 bg-stone-50">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-2 rounded-xl shadow-sm">
                  {item.icon}
                </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg leading-tight">{item.name}</h4>
                <div className="flex items-center gap-1 text-yellow-400">
                  <Star size={14} fill="currentColor" />
                  <span className="text-xs font-bold text-stone-400">{item.rating}</span>
                </div>
              </div>
              <p className="text-orange-500 font-bold text-xl mb-6">{item.price}</p>
              <button 
                onClick={addToCart}
                className="w-full bg-stone-900 text-white py-3.5 rounded-2xl font-bold hover:bg-orange-500 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart size={18} /> Add to Cart
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-stone-900 text-white overflow-hidden relative">
        {/* Decorative background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -ml-48 -mb-48" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-4 block">Professional Care</span>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Our Premium Services</h3>
            <p className="text-stone-400">We offer a wide range of services to ensure your pet's physical and mental well-being.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="p-8 rounded-[32px] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${service.color}`}>
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{service.name}</h4>
                <p className="text-stone-400 text-sm leading-relaxed mb-6">
                  Expert care provided by certified professionals with years of experience in pet handling.
                </p>
                <button className="text-sm font-bold text-orange-500 flex items-center gap-2 group">
                  Learn More <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="bg-orange-500 rounded-[48px] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 text-white relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -ml-24 -mb-24" />
          
          <div className="lg:w-1/2 relative z-10">
            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Have Questions? <br />We're Here to Help!</h3>
            <p className="text-orange-50 mb-10 text-lg opacity-90">
              Our team of pet experts is ready to assist you with any queries about our products or services.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-orange-100 uppercase tracking-wider">Call Us</p>
                  <p className="text-xl font-bold">+91 8610459311</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-orange-100 uppercase tracking-wider">Email Us</p>
                  <p className="text-xl font-bold">sabarishkrishna452@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-orange-100 uppercase tracking-wider">Visit Us</p>
                  <p className="text-xl font-bold">Coimbatore, Tamil Nadu, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full relative z-10">
            <form className="bg-white p-8 rounded-3xl shadow-2xl text-stone-800">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-stone-400 uppercase mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-400 uppercase mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all" placeholder="Your Email" />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-xs font-bold text-stone-400 uppercase mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-stone-50 border border-stone-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-50 pt-20 pb-10 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-orange-500 p-1.5 rounded-lg text-white">
                  <ShoppingBag size={18} />
                </div>
                <h1 className="text-xl font-bold tracking-tight">Paws & Tails</h1>
              </div>
              <p className="text-stone-500 text-sm leading-relaxed mb-8">
                Providing the best care for your pets since 2010. We are committed to quality and your pet's happiness.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-orange-500 hover:border-orange-500 transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h5 className="font-bold mb-6 uppercase tracking-wider text-xs">Quick Links</h5>
              <ul className="space-y-4 text-sm text-stone-500">
                {['About Us', 'Shop All', 'Our Services', 'Pet Care Tips', 'Contact'].map(item => (
                  <li key={item}><a href="#" className="hover:text-orange-500 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-6 uppercase tracking-wider text-xs">Categories</h5>
              <ul className="space-y-4 text-sm text-stone-500">
                {['Dog Supplies', 'Cat Supplies', 'Bird Supplies', 'Fish & Aquatic', 'Small Pets'].map(item => (
                  <li key={item}><a href="#" className="hover:text-orange-500 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-6 uppercase tracking-wider text-xs">Newsletter</h5>
              <p className="text-stone-500 text-sm mb-6">Subscribe to get special offers and pet care tips.</p>
              <div className="flex gap-2">
                <input type="email" className="bg-white border border-stone-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none w-full" placeholder="Email address" />
                <button className="bg-stone-900 text-white px-4 py-2.5 rounded-xl hover:bg-orange-500 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-400 text-xs font-medium">
            <p>© 2026 Paws & Tails Pet Shop. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-stone-600">Privacy Policy</a>
              <a href="#" className="hover:text-stone-600">Terms of Service</a>
              <a href="#" className="hover:text-stone-600">Shipping Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
