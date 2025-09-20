"use client";

import React from "react";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-indigo-100 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Bright Future University</h1>
          <nav className="space-x-6 text-gray-600 font-medium">
            <a href="#home" className="hover:text-indigo-600">Home</a>
            <a href="#courses" className="hover:text-indigo-600">Courses</a>
            <a href="#facilities" className="hover:text-indigo-600">Facilities</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-[70vh] flex flex-col items-center justify-center text-center bg-gradient-to-r from-indigo-400 to-indigo-600 text-white"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg">
          Welcome to Bright Future University
        </h2>
        <p className="mt-4 text-lg md:text-xl max-w-2xl">
          Empowering students with knowledge, skills, and opportunities for a brighter future.
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-indigo-600 font-bold rounded-full shadow hover:bg-gray-100">
          Apply Now
        </button>
      </section>

      {/* Courses Section */}
      <section id="courses" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-indigo-600">
          Popular Courses
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">Computer Science</h4>
            <p className="text-gray-600">
              Learn programming, AI, and modern software development.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">Business Management</h4>
            <p className="text-gray-600">
              Develop leadership and management skills for global business.
            </p>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2">Engineering</h4>
            <p className="text-gray-600">
              Hands-on training in mechanical, civil, and electrical fields.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="bg-indigo-50 py-16 px-6">
        <h3 className="text-3xl font-bold text-center mb-12 text-indigo-600">
          Our Facilities
        </h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h4 className="text-lg font-semibold">Modern Library</h4>
            <p className="text-gray-600">Thousands of books and e-resources.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h4 className="text-lg font-semibold">Research Labs</h4>
            <p className="text-gray-600">State-of-the-art labs for innovation.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h4 className="text-lg font-semibold">Sports Complex</h4>
            <p className="text-gray-600">World-class facilities for fitness and sports.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-8 text-indigo-600">
          Contact Us
        </h3>
        <form className="bg-white shadow-md rounded-xl p-6 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border rounded-lg px-4 py-2 h-28 focus:ring-2 focus:ring-indigo-400"
          ></textarea>
          <button className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700">
            Send Message
          </button>
        </form>
        <p className="text-center mt-6 text-gray-600">
          Or contact us directly: <br />
          📧 info@brightfutureuni.com | 📞 +92 300 7654321
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-white py-6 text-center text-gray-600">
        © {new Date().getFullYear()} Bright Future University. All Rights Reserved.
      </footer>

      {/* Floating Icons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4">
        <a
          href="#contact"
          className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700"
        >
          ✉
        </a>
        <a
          href="tel:+923007654321"
          className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600"
        >
          ☎
        </a>
      </div>
    </div>
  );
}
