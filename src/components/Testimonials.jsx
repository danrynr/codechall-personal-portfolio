import React from 'react';
import clientAvatar from '../assets/react.svg'; // Placeholder, replace with actual client avatar

const testimonials = [
  {
    id: 1,
    quote: "John is an exceptional developer who consistently delivers high-quality work. His attention to detail and problem-solving skills are truly impressive.",
    name: "Jane Smith",
    title: "CEO, Creative Solutions",
    avatar: clientAvatar,
  },
  {
    id: 2,
    quote: "Working with John was a pleasure. He understood our needs perfectly and brought our vision to life with his technical expertise and clear communication.",
    name: "David Lee",
    title: "Project Manager, Global Tech",
    avatar: clientAvatar,
  },
  {
    id: 3,
    quote: "The performance improvements John implemented significantly boosted our user engagement. He is a reliable and highly skilled professional.",
    name: "Sarah Chen",
    title: "Marketing Director, Innovate Corp.",
    avatar: clientAvatar,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 bg-gray-800 text-white p-4">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-700 p-6 rounded-lg shadow-lg flex flex-col items-center">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-24 h-24 rounded-full mb-4 border-2 border-blue-500"
              />
              <p className="italic text-lg mb-4">"{testimonial.quote}"</p>
              <p className="font-semibold text-blue-300">{testimonial.name}</p>
              <p className="text-gray-400 text-sm">{testimonial.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;