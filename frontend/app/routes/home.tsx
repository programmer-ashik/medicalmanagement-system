import React, { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Stethoscope, 
  Microscope, 
  Activity, 
  PhoneCall, 
  Mail, 
  MapPin, 
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Menu,
  Facebook,
  Twitter,
  Linkedin
} from "lucide-react";

import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "MedSys | Advanced Hospital Management" },
    { name: "description", content: "Leading the digitalization of healthcare with precision and security." },
  ];
}

const HeroSlides = [
  {
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200",
    title: "Advanced Patient Care",
    description: "Digitalizing healthcare management with precision and security for a better tomorrow.",
    btnText: "EXPLORE NOW"
  },
  {
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200",
    title: "Smart Hospital Systems",
    description: "Automated billing, appointment scheduling, and real-time medical logs.",
    btnText: "GET STARTED"
  },
  {
    image: "https://images.unsplash.com/photo-1581595224492-38411d815b49?auto=format&fit=crop&q=80&w=1200",
    title: "24/7 Digital Monitoring",
    description: "Connecting doctors and patients seamlessly through our secure portal.",
    btnText: "CONTACT US"
  }
];

const TeamMembers = [
  {
    name: "Dr. Ashik Hasan",
    role: "Chief Executive",
    img: "https://randomuser.me/api/portraits/men/41.jpg",
    bio: "Leading the digitalization of healthcare with 20 years of expertise."
  },
  {
    name: "Sarah Jenkins",
    role: "Tech Director",
    img: "https://randomuser.me/api/portraits/women/32.jpg",
    bio: "Innovating medical software solutions for maximum patient safety."
  },
  {
    name: "Marcus Sterling",
    role: "Operations Head",
    img: "https://randomuser.me/api/portraits/men/22.jpg",
    bio: "Optimizing hospital workflows to reduce wait times by 40%."
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % HeroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + HeroSlides.length) % HeroSlides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="min-h-screen bg-gray-700 font-sans text-gray-200 selection:bg-yellow-500/30">
      {/* Navigation */}
      <nav className="bg-gray-700/90 backdrop-blur-md sticky top-0 z-[100] border-b border-gray-600">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-yellow-500 p-1.5 rounded-lg">
              <Heart className="text-gray-700 w-5 h-5" fill="currentColor" />
            </div>
            <div className="text-2xl font-bold text-yellow-800 tracking-tighter">
              MED<span className="text-yellow-500">SYS</span>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center font-medium">
            <a href="#hero" className="hover:text-yellow-500 transition-colors text-sm uppercase tracking-wider">Home</a>
            <a href="#equipment" className="hover:text-yellow-500 transition-colors text-sm uppercase tracking-wider">Equipment</a>
            <a href="#team" className="hover:text-yellow-500 transition-colors text-sm uppercase tracking-wider">Management</a>
            <a href="#contact" className="hover:text-yellow-500 transition-colors text-sm uppercase tracking-wider">Contact</a>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-white rounded-full font-bold px-8 shadow-lg border-none">
              Login
            </Button>
          </div>
          
          <div className="md:hidden text-yellow-500">
            <Menu className="w-6 h-6 cursor-pointer" />
          </div>
        </div>
      </nav>

      {/* Hero Section - Custom React Implementation */}
      <section id="hero" className="relative h-[500px] md:h-[650px] overflow-hidden bg-black">
        {HeroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img 
              src={slide.image} 
              className={`w-full h-full object-cover brightness-50 transition-transform duration-[10s] ease-linear ${
                idx === currentSlide ? "scale-110" : "scale-100"
              }`} 
              alt={slide.title} 
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 bg-gradient-to-t from-gray-700/80 via-transparent to-transparent">
              <div className={`transform transition-all duration-700 delay-300 ${
                idx === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}>
                <h1 className="text-4xl md:text-7xl font-black text-yellow-800 drop-shadow-2xl max-w-4xl leading-none">
                  {slide.title}
                </h1>
                <p className="mt-6 text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto font-light">
                  {slide.description}
                </p>
                <Button size="lg" className="mt-10 bg-yellow-500 hover:bg-yellow-600 text-white px-10 py-7 rounded-full font-black text-lg hover:scale-105 transition-all shadow-2xl border-none">
                  {slide.btnText} <ChevronRight className="ml-2 w-6 h-6" />
                </Button>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Controls */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/20 hover:bg-yellow-500/80 text-white transition-all backdrop-blur-sm"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/20 hover:bg-yellow-500/80 text-white transition-all backdrop-blur-sm"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Custom Pagination */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {HeroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                idx === currentSlide ? "w-12 bg-yellow-500" : "w-4 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Medical Equipment Section */}
      <section id="equipment" className="py-24 bg-gray-700 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left Image Area */}
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-yellow-500 rounded-full z-0 opacity-10 animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1579154236594-c148f270288e?auto=format&fit=crop&q=80&w=800" 
                alt="MRI Scanner" 
                className="rounded-[2.5rem] shadow-2xl relative z-10 w-full object-cover h-[450px] border border-gray-500"
              />
              <div className="absolute -bottom-6 -right-6 p-8 bg-gray-600 rounded-3xl shadow-2xl z-20 border border-gray-500 flex flex-col items-center">
                <Activity className="text-yellow-500 w-10 h-10 mb-2 animate-bounce" />
                <p className="text-yellow-500 font-black text-4xl">99.9%</p>
                <p className="text-[10px] text-gray-300 uppercase font-black tracking-[0.2em]">Accuracy Rate</p>
              </div>
            </div>

            {/* Right Content Area */}
            <div 
              className="w-full lg:w-1/2 p-10 md:p-14 rounded-[3rem] border border-gray-500 shadow-inner relative overflow-hidden bg-gray-600"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239ca3af' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-1 bg-yellow-500 rounded-full" />
                <span className="text-yellow-500 font-black uppercase tracking-[0.3em] text-xs">Innovation</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-yellow-800 leading-tight">State-of-the-art Diagnostics</h2>
              
              <p className="mt-8 text-gray-100 text-xl leading-relaxed italic font-light opacity-90 border-l-4 border-yellow-500/40 pl-6">
                "Precision is the backbone of modern medicine. Our facility is equipped with the latest imaging and diagnostic tools to ensure every patient receives the right treatment at the right time."
              </p>
              
              <div className="mt-12 grid grid-cols-2 gap-6">
                <div className="bg-gray-700/40 p-6 rounded-2xl border border-gray-500 group hover:border-yellow-500/50 transition-all hover:bg-gray-700/60">
                  <Microscope className="text-yellow-500 w-6 h-6 mb-3" />
                  <h4 className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-1">Imaging</h4>
                  <p className="text-white font-black text-lg">3Tesla MRI</p>
                </div>
                <div className="bg-gray-700/40 p-6 rounded-2xl border border-gray-500 group hover:border-yellow-500/50 transition-all hover:bg-gray-700/60">
                  <ShieldCheck className="text-yellow-500 w-6 h-6 mb-3" />
                  <h4 className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-1">Pathology</h4>
                  <p className="text-white font-black text-lg">Robotic Lab</p>
                </div>
              </div>
              
              <Button size="lg" className="mt-12 bg-yellow-500 hover:bg-yellow-600 text-white px-10 py-7 rounded-2xl font-black shadow-xl border-none w-full sm:w-auto transform hover:-translate-y-1 transition-all">
                EXPLORE TECHNOLOGY
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-gray-600">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black text-yellow-800 uppercase tracking-tighter">Our Leadership</h2>
            <div className="w-24 h-1.5 bg-yellow-500 mx-auto mt-4 rounded-full" />
            <p className="text-gray-300 mt-6 max-w-xl mx-auto text-lg">The visionaries behind our medical excellence and digital transformation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TeamMembers.map((member, i) => (
              <div key={i} className="bg-gray-700 p-10 rounded-[3rem] text-center border border-gray-500 hover:border-yellow-500/50 transition-all duration-500 group shadow-2xl relative">
                <div className="relative w-40 h-40 mx-auto mb-8">
                  <div className="absolute inset-0 bg-yellow-500 rounded-full scale-110 blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="rounded-full w-full h-full object-cover border-4 border-yellow-500 relative z-10 grayscale group-hover:grayscale-0 transition-all duration-700 shadow-xl" 
                  />
                </div>
                <h4 className="text-3xl font-black text-white mb-1">{member.name}</h4>
                <p className="text-yellow-500 font-black uppercase text-xs tracking-[0.3em] mb-6">{member.role}</p>
                <p className="text-gray-400 text-sm italic leading-relaxed px-2 opacity-80 group-hover:opacity-100 transition-opacity">
                  "{member.bio}"
                </p>
                <div className="mt-8 flex justify-center space-x-6 opacity-40 group-hover:opacity-100 transition-all">
                  <Linkedin className="w-5 h-5 text-gray-400 hover:text-yellow-500 cursor-pointer" />
                  <Twitter className="w-5 h-5 text-gray-400 hover:text-yellow-500 cursor-pointer" />
                  <Facebook className="w-5 h-5 text-gray-400 hover:text-yellow-500 cursor-pointer" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-700">
        <div className="container mx-auto px-6">
          <div className="bg-gray-600 rounded-[4rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-gray-500">
            {/* Form Side */}
            <div className="w-full md:w-3/5 p-12 md:p-20">
              <h2 className="text-5xl font-black text-yellow-800 mb-4">Reach Out</h2>
              <p className="text-gray-300 text-lg mb-12">Have questions about our system or want to book a demo? Send us a message.</p>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Full Name</label>
                    <input type="text" placeholder="John Doe" className="bg-gray-700 border border-gray-500 p-5 rounded-2xl focus:ring-2 focus:ring-yellow-500 outline-none transition w-full text-white placeholder:text-gray-600 shadow-inner" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="bg-gray-700 border border-gray-500 p-5 rounded-2xl focus:ring-2 focus:ring-yellow-500 outline-none transition w-full text-white placeholder:text-gray-600 shadow-inner" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Subject</label>
                  <input type="text" placeholder="Inquiry about MRI Systems" className="bg-gray-700 border border-gray-500 p-5 rounded-2xl focus:ring-2 focus:ring-yellow-500 outline-none transition w-full text-white placeholder:text-gray-600 shadow-inner" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Message</label>
                  <textarea rows={5} placeholder="How can we help you?" className="bg-gray-700 border border-gray-500 p-5 rounded-2xl focus:ring-2 focus:ring-yellow-500 outline-none transition w-full text-white placeholder:text-gray-600 shadow-inner resize-none"></textarea>
                </div>
                <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-white font-black px-12 py-8 rounded-2xl transition shadow-2xl w-full md:w-auto border-none text-lg">
                  SEND MESSAGE
                </Button>
              </form>
            </div>
            
            {/* Info Side */}
            <div className="w-full md:w-2/5 bg-gray-800/80 p-12 md:p-20 flex flex-col justify-center border-l border-gray-500 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500 opacity-5 rounded-full -mr-16 -mt-16"></div>
              <div className="space-y-12 relative z-10">
                <div className="flex items-start gap-6">
                  <div className="bg-yellow-500 p-4 rounded-2xl shadow-lg"><PhoneCall className="text-gray-800 w-7 h-7" /></div>
                  <div>
                    <h4 className="text-yellow-500 font-black uppercase tracking-[0.2em] text-[10px] mb-2">Emergency line</h4>
                    <p className="text-3xl font-black text-white tracking-tighter">+1 800 555 0199</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-yellow-500 p-4 rounded-2xl shadow-lg"><Mail className="text-gray-800 w-7 h-7" /></div>
                  <div>
                    <h4 className="text-yellow-500 font-black uppercase tracking-[0.2em] text-[10px] mb-2">Direct Support</h4>
                    <p className="text-2xl font-black text-white tracking-tight">help@medsys.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="bg-yellow-500 p-4 rounded-2xl shadow-lg"><MapPin className="text-gray-800 w-7 h-7" /></div>
                  <div>
                    <h4 className="text-yellow-500 font-black uppercase tracking-[0.2em] text-[10px] mb-2">Main Campus</h4>
                    <p className="text-xl font-bold text-gray-300 leading-snug">12th St, Digital Medical Square, Silicon Valley, CA.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-gray-700 border-t border-gray-600">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-10 md:mb-0 text-center md:text-left">
            <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
              <div className="bg-yellow-500 p-1.5 rounded-lg"><Heart className="text-gray-700 w-5 h-5" fill="currentColor" /></div>
              <p className="text-yellow-800 font-black text-3xl tracking-tighter">MED<span className="text-yellow-500">SYS</span></p>
            </div>
            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
              Global leaders in hospital management software and high-precision medical diagnostics. Trusted by 500+ clinics worldwide.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-8">
            <div className="flex space-x-6">
              <a href="#" className="bg-gray-600 p-4 rounded-full hover:bg-yellow-500 hover:text-gray-800 transition-all shadow-lg"><Facebook size={20}/></a>
              <a href="#" className="bg-gray-600 p-4 rounded-full hover:bg-yellow-500 hover:text-gray-800 transition-all shadow-lg"><Twitter size={20}/></a>
              <a href="#" className="bg-gray-600 p-4 rounded-full hover:bg-yellow-500 hover:text-gray-800 transition-all shadow-lg"><Linkedin size={20}/></a>
            </div>
            <div className="flex gap-8 text-[10px] uppercase font-black tracking-[0.2em] text-gray-500">
              <a href="#" className="hover:text-yellow-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-yellow-500 transition-colors">Terms of Service</a>
            </div>
            <p className="text-gray-600 text-[10px] uppercase font-bold tracking-[0.3em]">
              © 2026 MedSys International Corp.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}