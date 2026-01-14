import React from 'react';
import { UserButton } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // Import Link for routing
import Header from '@/components/custom/Header';
import { Button } from '@/components/ui/button';

function Home() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-white min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="text-center py-24 px-6">
        <motion.h1
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-gray-800 mb-6"
        >
          Build Your Resume in Minutes
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg text-gray-600 max-w-2xl mx-auto mb-8"
        >
          Craft stunning, job-winning resumes with ease using our customizable templates and one-click export.
        </motion.p>
        
        {/* Button to navigate to dashboard */}
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          <Link to="/dashboard"> {/* Add Link component for routing */}
            <Button className="px-6 py-3 text-lg rounded-xl">
              Get Started For Free
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-14">
            Why Choose Our Resume Builder?
          </h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {[
              { title: 'Modern Templates', desc: 'Choose from elegant and professional designs.' },
              { title: 'Real-time Preview', desc: 'See your changes instantly as you edit.' },
              { title: 'Easy Export', desc: 'Download, print, or share your resume with one click.' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-50 rounded-2xl shadow-md p-6"
              >
                <h3 className="text-xl font-semibold mb-2 text-gray-700">{feature.title}</h3>
                <p className="text-gray-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-blue-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: 'Akash M.',
                quote: 'Super smooth experience! I created my resume in just 10 minutes.',
              },
              {
                name: 'Priya S.',
                quote: 'The templates are so professional. Got shortlisted right after applying!',
              },
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 * idx, duration: 0.6 }}
                className="bg-white shadow-xl rounded-2xl p-6"
              >
                <p className="text-gray-600 italic">“{testimonial.quote}”</p>
                <h4 className="mt-4 text-right font-semibold text-gray-800">– {testimonial.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white text-center">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-gray-800 mb-4"
        >
          Ready to Stand Out?
        </motion.h3>
        <p className="text-gray-600 mb-6">
          Join thousands of users creating stunning resumes with just a few clicks.
        </p>
        <Link to="/dashboard"> {/* Add Link component for routing */}
          <Button className="px-6 py-3 text-lg rounded-xl">
            Start Building Now
          </Button>
        </Link>
      </section>
    </div>
  );

  
}

export default Home;
