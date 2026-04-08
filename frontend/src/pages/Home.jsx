import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Star, Menu, X, ChevronDown, Stethoscope, Home as HomeIcon, TestTube, Calendar, Shield, Award, Users, ArrowRight, CheckCircle, Heart, Zap, Target, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'gallery', 'testimonials', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  const services = [
    {
      icon: Stethoscope,
      title: 'Online Doctor Consultation',
      description: 'Connect with experienced doctors from the comfort of your home. Get expert medical advice through video or phone consultation.',
      price: '₹299 onwards',
      features: ['24/7 Availability', 'Instant Prescriptions', 'Follow-up Support']
    },
    {
      icon: TestTube,
      title: 'Home Sample Collection',
      description: 'Convenient at-home blood sample collection service. Our trained phlebotomists visit your location at your preferred time.',
      price: '₹199 onwards',
      features: ['Free Home Visit', 'Same Day Reports', 'Safe & Hygienic']
    },
    {
      icon: Calendar,
      title: 'Health Checkup Packages',
      description: 'Comprehensive health checkup packages tailored to your needs. Preventive care for you and your family.',
      price: '₹999 onwards',
      features: ['Full Body Checkup', 'Expert Analysis', 'Detailed Reports']
    },
    {
      icon: Shield,
      title: 'Chronic Disease Management',
      description: 'Ongoing care and monitoring for chronic conditions like diabetes, hypertension, and thyroid disorders.',
      price: '₹499 onwards',
      features: ['Regular Monitoring', 'Medicine Reminders', 'Diet Consultation']
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'Excellent service! The home sample collection was very convenient and the staff was professional. Got my reports on time with detailed explanations.',
      date: '2 weeks ago'
    },
    {
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'Very impressed with the online consultation service. The doctor was patient, listened to all my concerns, and provided clear guidance. Highly recommended!',
      date: '1 month ago'
    },
    {
      name: 'Anita Desai',
      rating: 5,
      text: 'Best healthcare service in HSR Layout. The team is caring, punctual, and the whole process is hassle-free. Great value for money!',
      date: '3 weeks ago'
    },
    {
      name: 'Vikram Singh',
      rating: 4,
      text: 'Good experience overall. The home collection service saved me a lot of time. Reports were accurate and delivered promptly.',
      date: '1 week ago'
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&q=80',
    'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80',
    'https://images.unsplash.com/photo-1516841273335-e39b37888115?w=800&q=80',
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
    'https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=800&q=80'
  ];

  const faqs = [
    {
      question: 'How do I book an online consultation?',
      answer: 'Simply call us at +91 91455 58883 or visit our center. Our team will connect you with the right specialist based on your needs.'
    },
    {
      question: 'Is home sample collection safe?',
      answer: 'Absolutely! Our trained phlebotomists follow strict hygiene protocols. All equipment is sterile and disposed of properly after each collection.'
    },
    {
      question: 'How soon will I get my test reports?',
      answer: 'Most reports are available within 24-48 hours. For urgent tests, same-day reports are also available. You\'ll receive reports via email and WhatsApp.'
    },
    {
      question: 'Do you accept insurance?',
      answer: 'Yes, we accept most major health insurance plans. Please contact us with your insurance details for verification.'
    }
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: 'Certified Professionals',
      description: 'All our doctors and medical staff are highly qualified, certified, and experienced in their specialties.'
    },
    {
      icon: Heart,
      title: 'Patient-Centric Care',
      description: 'Your comfort and health are our top priorities. We provide personalized care tailored to your needs.'
    },
    {
      icon: Zap,
      title: 'Quick & Convenient',
      description: 'Same-day reports, 24/7 availability, and doorstep services designed to save your valuable time.'
    },
    {
      icon: Target,
      title: 'Accurate Diagnostics',
      description: 'State-of-the-art equipment and stringent quality controls ensure precise and reliable results.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
                <Stethoscope className="w-7 h-7 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Sivantaa Healthcare</h1>
                <p className="text-xs text-emerald-600 font-medium">Your Health, Our Priority</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {['Home', 'About', 'Services', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-all duration-200 hover:text-emerald-600 relative group ${
                    activeSection === item.toLowerCase() ? 'text-emerald-600' : 'text-gray-700'
                  }`}
                >
                  {item}
                  <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-emerald-600 transform origin-left transition-transform duration-200 ${
                    activeSection === item.toLowerCase() ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}></span>
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <a href="tel:+919145558883" className="hidden md:block">
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100 animate-in slide-in-from-top duration-200">
              <nav className="flex flex-col space-y-3">
                {['Home', 'About', 'Services', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`text-left px-4 py-2 rounded-lg transition-colors ${
                      activeSection === item.toLowerCase()
                        ? 'bg-emerald-50 text-emerald-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
                <a href="tel:+919145558883" className="px-4 pt-2">
                  <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 via-teal-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
              <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md border border-emerald-100">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-semibold text-gray-900">4.8 Rating</span>
                <span className="text-sm text-gray-500">• 605+ Reviews</span>
              </div>

              <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Quality Healthcare
                <span className="block text-emerald-600 mt-2">At Your Doorstep</span>
              </h2>

              <p className="text-xl text-gray-600 leading-relaxed">
                Experience hassle-free online doctor consultations and convenient home sample collection services in HSR Layout, Bengaluru. Your health is our top priority.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+919145558883">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                    <Phone className="w-5 h-5 mr-2" />
                    Book Appointment
                  </Button>
                </a>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection('services')}
                  className="w-full sm:w-auto text-lg px-8 py-6 border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 transition-all duration-300"
                >
                  Our Services
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-3xl font-bold text-emerald-600">10+</div>
                  <div className="text-sm text-gray-600 mt-1">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-600">50k+</div>
                  <div className="text-sm text-gray-600 mt-1">Happy Patients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-600">24/7</div>
                  <div className="text-sm text-gray-600 mt-1">Available</div>
                </div>
              </div>
            </div>

            <div className="relative animate-in fade-in slide-in-from-right duration-700">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80"
                  alt="Healthcare Professional"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Certified & Trusted</div>
                    <div className="text-lg font-bold text-gray-900">ISO 9001:2015</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">About Sivantaa Healthcare</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Delivering excellence in healthcare services for over a decade</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Sivantaa Healthcare has been a trusted name in HSR Layout, Bengaluru, providing comprehensive healthcare solutions that combine modern technology with personalized care. Our mission is to make quality healthcare accessible and convenient for everyone.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                With a team of experienced doctors, skilled phlebotomists, and dedicated support staff, we ensure that every patient receives the attention and care they deserve. Our online consultation platform and home sample collection services are designed to save you time while maintaining the highest standards of medical care.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We believe in preventive healthcare and continuous monitoring, which is why we offer comprehensive health checkup packages and chronic disease management programs tailored to individual needs.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Certified Professionals</h4>
                    <p className="text-sm text-gray-600 mt-1">Highly qualified medical team</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Patient-Centric</h4>
                    <p className="text-sm text-gray-600 mt-1">Your comfort is our priority</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80"
                  alt="Medical consultation"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80"
                  alt="Healthcare team"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
                />
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose Sivantaa Healthcare?</h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Experience the difference of truly patient-centered healthcare</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="text-center group">
                  <div className="relative inline-block mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="w-10 h-10 text-white" strokeWidth={2} />
                    </div>
                    <div className="absolute inset-0 bg-emerald-400 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-emerald-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 px-4 py-2 rounded-full mb-4">
              <Stethoscope className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-700">Our Expertise</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Comprehensive healthcare solutions tailored to your needs</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-400/10 to-teal-500/10 rounded-bl-full transform translate-x-8 -translate-y-8"></div>
                <CardContent className="p-8 relative">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <service.icon className="w-8 h-8 text-white" strokeWidth={2} />
                      </div>
                      <div className="absolute inset-0 bg-emerald-400 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <div className="inline-flex items-center space-x-2 bg-emerald-50 px-3 py-1 rounded-lg">
                        <span className="text-emerald-700 font-bold text-lg">{service.price}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-gray-700">
                        <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                          <CheckCircle className="w-3 h-3 text-emerald-600" />
                        </div>
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <a href="tel:+919145558883" className="inline-block w-full">
                    <Button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                      Book This Service
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">10+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">50k+</div>
              <div className="text-gray-600">Happy Patients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">24/7</div>
              <div className="text-gray-600">Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">4.8★</div>
              <div className="text-gray-600">Patient Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 px-4 py-2 rounded-full mb-4">
              <Award className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-700">Our Facility</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">State-of-the-Art Healthcare</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Experience world-class medical infrastructure and comfortable environment</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 aspect-square"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/70 via-emerald-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                  <div className="text-white text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-lg font-semibold">Sivantaa Healthcare</p>
                    <p className="text-sm text-emerald-200">Professional Care</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications Banner */}
          <div className="mt-16 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                  <Shield className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">ISO 9001:2015</h4>
                <p className="text-gray-600 text-sm">Certified Quality Standards</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                  <Award className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">NABL Accredited</h4>
                <p className="text-gray-600 text-sm">Accurate Lab Results</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                  <Users className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Experienced Team</h4>
                <p className="text-gray-600 text-sm">Expert Medical Professionals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-teal-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full mb-4 shadow-sm">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-semibold text-gray-700">4.8 Rating • 605+ Reviews</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Real experiences from our valued patients across Bengaluru</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6 text-lg italic">"{testimonial.text}"</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{testimonial.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                        <p className="text-sm text-gray-500">{testimonial.date}</p>
                      </div>
                    </div>
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sivantaa+Healthcare+HSR+Layout+Bengaluru"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 text-lg px-8">
                Read More Reviews on Google
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Find answers to common questions</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-gray-200 rounded-xl px-6 bg-white shadow-sm hover:shadow-md transition-shadow">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-emerald-600 transition-colors py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">We're here to help you with all your healthcare needs</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Cards */}
            <div className="space-y-6">
              <Card className="border-2 border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Phone className="w-7 h-7 text-white" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
                      <a href="tel:+919145558883" className="text-2xl font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                        +91 91455 58883
                      </a>
                      <p className="text-gray-600 mt-2">Available 24/7 for consultations</p>
                      <a href="tel:+919145558883">
                        <Button className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white">
                          <Phone className="w-4 h-4 mr-2" />
                          Call Now
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <MapPin className="w-7 h-7 text-white" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Us</h3>
                      <p className="text-lg text-gray-700 font-medium">HSR Layout</p>
                      <p className="text-gray-600">Bengaluru, Karnataka</p>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Sivantaa+Healthcare+HSR+Layout+Bengaluru"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="outline" className="mt-4 border-emerald-600 text-emerald-600 hover:bg-emerald-50">
                          <MapPin className="w-4 h-4 mr-2" />
                          Get Directions
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Clock className="w-7 h-7 text-white" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Working Hours</h3>
                      <p className="text-lg text-gray-700 font-medium">Open Daily</p>
                      <p className="text-gray-600">24/7 Online Consultation</p>
                      <p className="text-sm text-emerald-600 mt-3 font-medium">
                        <CheckCircle className="w-4 h-4 inline mr-1" />
                        Emergency Services Available
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.1!2d77.638!3d12.912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzQzLjIiTiA3N8KwMzgnMTYuOCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sivantaa Healthcare Location"
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="relative bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            <div className="relative z-10">
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Ready to Take Care of Your Health?
              </h3>
              <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
                Book your consultation today and experience quality healthcare at your doorstep
              </p>
              <a href="tel:+919145558883">
                <Button size="lg" className="bg-white text-emerald-600 hover:bg-emerald-50 text-lg px-12 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                  <Phone className="w-5 h-5 mr-2" />
                  Book Your Appointment Now
                </Button>
              </a>
              <p className="text-emerald-100 mt-4 text-sm">Or call us at +91 91455 58883</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Sivantaa Healthcare</h3>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Your trusted partner in healthcare, providing quality medical services with compassion and excellence.
              </p>
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-white font-semibold">4.8 Rating</span>
                <span className="text-gray-400">• 605+ Reviews</span>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['Home', 'About', 'Services', 'Testimonials', 'Contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="hover:text-emerald-400 transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <a href="tel:+919145558883" className="hover:text-emerald-400 transition-colors">
                    +91 91455 58883
                  </a>
                </li>
                <li className="flex items-start space-x-2">
                  <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>HSR Layout, Bengaluru, Karnataka</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Clock className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>Open Daily • 24/7 Available</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Sivantaa Healthcare. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;