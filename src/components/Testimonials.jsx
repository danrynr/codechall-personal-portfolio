import React, { useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    quote:
      "John is an exceptional developer who consistently delivers high-quality work. His attention to detail and problem-solving skills are truly impressive.",
    name: "Jane Smith",
    title: "CEO, Creative Solutions",
    avatar: "https://picsum.photos/seed/avatar1/100/100",
  },
  {
    id: 2,
    quote:
      "Working with John was a pleasure. He understood our needs perfectly and brought our vision to life with his technical expertise and clear communication.",
    name: "David Lee",
    title: "Project Manager, Global Tech",
    avatar: "https://picsum.photos/seed/avatar2/100/100",
  },
  {
    id: 3,
    quote:
      "The performance improvements John implemented significantly boosted our user engagement. He is a reliable and highly skilled professional.",
    name: "Sarah Chen",
    title: "Marketing Director, Innovate Corp.",
    avatar: "https://picsum.photos/seed/avatar3/100/100",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">What Clients Say</h2>
        <div className="relative bg-gray-800 p-8 rounded-lg shadow-lg max-w-2xl mx-auto">
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-accent hover:bg-purple-700 text-white p-3 rounded-full z-10"
          >
            <FaArrowLeft />
          </button>
          <div className="flex flex-col items-center">
            <img
              src={currentTestimonial.avatar}
              alt={currentTestimonial.name}
              className="w-24 h-24 rounded-full mb-6 border-4 border-accent object-cover"
            />
            <p className="italic text-lg mb-6 max-w-xl">
              "{currentTestimonial.quote}"
            </p>
            <p className="font-semibold text-accent text-xl">
              {currentTestimonial.name}
            </p>
            <p className="text-gray-400 text-md">
              {currentTestimonial.title}
            </p>
          </div>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-accent hover:bg-purple-700 text-white p-3 rounded-full z-10"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;