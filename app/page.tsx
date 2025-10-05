'use client';

import Image from "next/image";
import { InlineWidget } from "react-calendly";
import { Heart, MapPin, Clock, Star, Shield, DogIcon } from "lucide-react";
import ImageCarousel from "./components/ImageCarousel";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-pink-100">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/priscilla_premium_petcare_logo.png" alt="Priscilla's Premium Pet Care" width={70} height={70} className="rounded-full" />
            <div className="hidden sm:block">
              <h1 className="text-xl font-serif font-semibold text-rose-700">Priscilla&apos;s Premium Pet Care</h1>
              <p className="text-xs text-purple-600 tracking-wider">DOG WALKING & PET SITTING</p>
            </div>
          </div>
          <a
            href="#book"
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-6 py-2.5 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Book Now
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-rose-100 text-rose-700 px-4 py-2 rounded-full text-sm font-medium">
              <MapPin className="inline w-4 h-4 mr-2" />
              Fresh Meadows, Queens NY
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-800 leading-tight">
              Premium Care for Your Beloved Pets
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Veteran dog owner with a genuine love for all animals. Professional, reliable, and compassionate pet care services tailored to your furry family members.
            </p>
            <div className="flex gap-4">
              <a
                href="#book"
                className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-3.5 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Schedule Service
              </a>
              <a
                href="#services"
                className="border-2 border-rose-300 text-rose-700 hover:bg-rose-50 px-8 py-3.5 rounded-full font-medium transition-all duration-300"
              >
                Learn More
              </a>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[500px]">
            <ImageCarousel
              images={[
                '/dog_photo_1.jpg',
                '/dog_photo_2.jpg',
                '/dog_photo_3.jpg',
                '/dog_photo_4.jpg',
                '/dog_photo_5.jpg',
                '/dog_photo_6.jpg',
                '/dog_photo_7.jpg',
                '/dog_photo_8.jpg',
                '/dog_photo_9.jpg',
                '/dog_photo_10.jpg',
                '/dog_photo_11.jpg',
                '/dog_photo_12.jpg'
              ]}
              imageFocus={[
                'center bottom',
                'center center',
                'center center',
                'center center',
                'center center',
                'center center',
                'center center',
                'center center',
                'center center',
                'center center',
                'center center',
                'center center'
              ]}
              autoPlayInterval={5000}
            />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-12 border-y border-pink-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <Star className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-gray-800">15+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div>
              <Heart className="w-12 h-12 text-rose-500 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-gray-800">100%</h3>
              <p className="text-gray-600">Pet Happiness</p>
            </div>
            <div>
              <Shield className="w-12 h-12 text-purple-500 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-gray-800">Insured</h3>
              <p className="text-gray-600">& Bonded</p>
            </div>
            <div>
              <Clock className="w-12 h-12 text-pink-500 mx-auto mb-3" />
              <h3 className="text-3xl font-bold text-gray-800">Flexible</h3>
              <p className="text-gray-600">Scheduling</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Image src="/priscilla_premium_petcare_logo.png" alt="Priscilla's Premium Pet Care" width={120} height={120} className="rounded-full shadow-lg" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive pet care services designed with love and expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Dog Walking */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow border-2 border-pink-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-bl from-rose-100 to-transparent w-32 h-32 rounded-bl-full"></div>
            <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center mb-6 relative z-10">
              <DogIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-4 relative z-10">Dog Walking</h3>
            <p className="text-gray-600 mb-6 leading-relaxed relative z-10">
              Professional dog walking services with personalized attention. Solo or small group walks tailored to your dog&apos;s energy level and needs.
            </p>

            <div className="space-y-4 mb-6 relative z-10">
              <div className="flex items-center justify-between p-4 bg-rose-50 rounded-lg border border-rose-200">
                <div>
                  <p className="font-semibold text-gray-800">30-Minute Walk</p>
                  <p className="text-sm text-gray-600">Perfect for daily exercise</p>
                </div>
                <p className="text-2xl font-bold text-rose-600">$30</p>
              </div>
              <div className="flex items-center justify-between p-4 bg-rose-50 rounded-lg border border-rose-200">
                <div>
                  <p className="font-semibold text-gray-800">1-Hour Walk</p>
                  <p className="text-sm text-gray-600">Extended adventure time</p>
                </div>
                <p className="text-2xl font-bold text-rose-600">$50</p>
              </div>
            </div>

            <ul className="space-y-2 text-gray-600 relative z-10">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-rose-400 rounded-full"></div>
                GPS tracked routes
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-rose-400 rounded-full"></div>
                Photo updates during walks
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-rose-400 rounded-full"></div>
                Fresh water provided
              </li>
            </ul>
          </div>

          {/* Home Visits & Check-ins */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow border-2 border-pink-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-bl from-purple-100 to-transparent w-32 h-32 rounded-bl-full"></div>
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mb-6 relative z-10">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-4 relative z-10">Home Visits & Check-ins</h3>
            <p className="text-gray-600 mb-6 leading-relaxed relative z-10">
              In-home pet care so your pets stay comfortable in their own environment. Perfect for cats, dogs, and all types of pets.
            </p>

            <div className="space-y-4 mb-6 relative z-10">
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-baseline justify-between mb-2">
                  <p className="font-semibold text-gray-800">Home Visit</p>
                  <p className="text-2xl font-bold text-purple-600">$20-$30</p>
                </div>
                <p className="text-sm text-gray-600">Customized based on services needed</p>
              </div>
            </div>

            <div className="mb-4 relative z-10">
              <p className="text-sm font-semibold text-gray-700 mb-2">Services Include:</p>
            </div>

            <ul className="space-y-2 text-gray-600 relative z-10">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                Feeding & fresh water
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                Changing pee pads
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                Cleaning litter boxes*
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                Medication administration*
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                Stimulating play & exercise
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                Comforting care & love
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                Photo & text updates
              </li>
            </ul>
            <p className="text-xs text-gray-500 mt-4 italic relative z-10">*Price varies based on specific requirements</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gradient-to-r from-rose-50 to-purple-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 mb-6">
              About Priscilla&apos;s Premium Pet Care
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              As a veteran dog owner and passionate animal lover, I understand that your pets are family. With years of experience caring for dogs, cats, and all types of animals, I provide personalized, premium care that gives you peace of mind.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Based in Fresh Meadows, Queens NY, I serve the local community with reliable, professional pet care services. Every pet is unique, and I tailor my approach to meet their individual needs, ensuring they feel safe, loved, and happy.
            </p>
          </div>
        </div>
      </section>

      {/* Calendly Booking Section */}
      <section id="book" className="relative overflow-hidden py-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100"></div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-rose-200 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-200 rounded-full blur-3xl opacity-40"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <Image src="/priscilla_premium_petcare_logo.png" alt="Priscilla's Premium Pet Care" width={140} height={140} className="rounded-full shadow-2xl relative" />
              </div>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-800 mb-6">
              Ready to Book?
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-4 font-medium">
              Schedule your pet care service today and give your furry friend the premium care they deserve!
            </p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose a time that works best for you - we offer flexible scheduling to fit your busy life
            </p>
          </div>
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-rose-200">
            <InlineWidget
              url="https://calendly.com/priscillaag623"
              styles={{ height: '700px' }}
            />
          </div>

          {/* Additional CTA below calendar */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Questions before booking?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#services"
                className="inline-block border-2 border-rose-400 text-rose-700 hover:bg-rose-50 px-8 py-3 rounded-full font-medium transition-all duration-300"
              >
                View Our Services
              </a>
              <a
                href="#book"
                className="inline-block bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Schedule Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="bg-gradient-to-r from-rose-500 to-pink-500 py-16 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif font-bold mb-4">Serving Fresh Meadows, Queens NY</h2>
          <p className="text-lg mb-8 text-pink-100">
            Professional, reliable, and compassionate pet care for your furry family members
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>Fresh Meadows, Queens, NY</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              <span>All Pets Welcome</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <Image src="/priscilla_premium_petcare_logo.png" alt="Priscilla's Premium Pet Care" width={60} height={60} className="rounded-full" />
              <div>
                <h3 className="text-lg font-serif font-semibold text-white">Priscilla&apos;s Premium Pet Care</h3>
                <p className="text-sm text-gray-400">Fresh Meadows, Queens NY</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm">&copy; 2025 Priscilla&apos;s Premium Pet Care. All rights reserved.</p>
              <p className="text-xs text-gray-500 mt-1">Caring for your pets with love and dedication</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
