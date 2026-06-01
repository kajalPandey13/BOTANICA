import React, { useState } from 'react';
import { Mail, MapPin, Send, MessageSquareText } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Intercept submit event
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate submission delay
    setIsSubmitted(true);
    
    // Clear data
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 flex-1">
      
      {/* Title Header */}
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-800 mb-4">
          Contact Our Team
        </h1>
        <p className="text-base text-slate-500 max-w-lg mx-auto">
          Have feedback or technical questions about the classifier? Reach out using the form below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-100 shadow-md shadow-slate-100/30 p-6 rounded-2xl">
            <h3 className="font-bold text-slate-800 text-lg mb-6 flex items-center">
              <MessageSquareText className="h-5 w-5 text-leaf mr-2" />
              Information
            </h3>
            
            <div className="space-y-4 text-sm text-slate-500">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-leaf mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-800">Email Address</p>
                  <a href="mailto:support@botanica.ai" className="hover:text-leaf transition">support@botanica.ai</a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-leaf mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-800">Location</p>
                  <p>Botanica Diagnostics Lab<br />Avenue of Crops, New Delhi, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-slate-100 p-8 rounded-2xl shadow-xl shadow-slate-100/50">
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="mx-auto w-12 h-12 rounded-full bg-mint-50 border border-mint-100 flex items-center justify-center text-leaf mb-4">
                <Send className="h-6 w-6 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Message Sent Successfully!</h3>
              <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
                Thank you for reaching out. A botanical support technician will review your request and get back to you soon.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-5 rounded-lg text-sm transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name input */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-leaf focus:ring-1 focus:ring-leaf transition-all placeholder:text-slate-400"
                    placeholder="Enter your name"
                  />
                </div>
                
                {/* Email input */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-leaf focus:ring-1 focus:ring-leaf transition-all placeholder:text-slate-400"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              {/* Subject input */}
              <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Subject
                </label>
                <input 
                  type="text" 
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-leaf focus:ring-1 focus:ring-leaf transition-all placeholder:text-slate-400"
                  placeholder="What is this regarding?"
                />
              </div>

              {/* Message input */}
              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Message Content
                </label>
                <textarea 
                  id="message"
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-leaf focus:ring-1 focus:ring-leaf transition-all resize-none placeholder:text-slate-400"
                  placeholder="Type your message here..."
                />
              </div>

              {/* Submit button */}
              <button 
                type="submit"
                className="w-full inline-flex items-center justify-center bg-leaf hover:bg-green-700 text-white font-bold py-3.5 px-6 rounded-xl transition shadow-lg shadow-green-600/10 hover:shadow-green-600/20"
              >
                Send Message
              </button>

            </form>
          )}
        </div>

      </div>

    </div>
  );
}
