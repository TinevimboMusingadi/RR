
import React from 'react';

const testimonials = [
  {
    name: "Tinashe Moyo",
    location: "Mbare",
    text: "I used to wait hours for a plumber. With Rese Rese, I found one two streets away in 5 minutes. Amazing service!",
    image: "https://picsum.photos/200/200?random=1"
  },
  {
    name: "Sandra Chirwa",
    location: "Chitungwiza",
    text: "Being a gig worker on RR changed my life. I can now fund my studies by doing graphic design for local businesses.",
    image: "https://picsum.photos/200/200?random=2"
  },
  {
    name: "Baba Kudzi",
    location: "Highfield",
    text: "A very reliable platform. The verification process gives me peace of mind when someone comes to fix my roof.",
    image: "https://picsum.photos/200/200?random=3"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-black text-black text-center mb-16 tracking-tighter">VOICES OF HARARE</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-gray-50 p-10 rounded-[2.5rem] relative">
              <p className="text-lg text-gray-700 italic mb-8">"{t.text}"</p>
              <div className="flex items-center space-x-4">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full border-2 border-white shadow-md" />
                <div>
                  <h5 className="font-bold text-black">{t.name}</h5>
                  <p className="text-sm text-gray-500">{t.location}</p>
                </div>
              </div>
              <div className="absolute top-8 right-8 text-6xl text-gray-200 font-serif leading-none">”</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
