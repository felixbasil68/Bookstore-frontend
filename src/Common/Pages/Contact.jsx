import React from 'react'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Header from '../Components/Header';

function Contact() {
  return (
    <>
    <Header />
      <div className="w-full bg-white py-16 px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-500">
            Have a question, feedback, or just want to say hello? We’re always happy
            to hear from you. Reach out using the details below or send us a message
            directly!
          </p>
        </div>


        {/* Info Cards */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="flex items-center gap-4 bg-white shadow rounded-xl p-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <FaMapMarkerAlt />
            </div>
            <p className="text-gray-700">1233  lowerStreet, Apt 56,<br />Kochi, Kerala</p>
          </div>


          <div className="flex items-center gap-4 bg-white shadow rounded-xl p-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600">
              <FaPhoneAlt />
            </div>
            <p className="text-gray-700">+91 45252543210</p>
          </div>


          <div className="flex items-center gap-4 bg-white shadow rounded-xl p-6">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-100 text-red-600">
              <FaEnvelope />
            </div>
            <p className="text-gray-700">bookstore@gmail.com</p>
          </div>
        </div>


        {/* Form & Map */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
  
          <div className="bg-white shadow rounded-xl p-8">
            <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none"
              />
              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none resize-none"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Send Message ▶
              </button>
            </form>
          </div>


          {/* Map */}
          <div className="bg-white shadow rounded-xl overflow-hidden">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=Luminar%20Technolab%20Kochi&output=embed"
              className="w-full h-full min-h-100 border-0"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>






    </>
  )
}

export default Contact