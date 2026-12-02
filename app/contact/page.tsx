import { Mail, MessageSquare, MapPin, Send } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — AprilGamer",
  description: "Get in touch with the AprilGamer team for support, feedback, or inquiries.",
};

export default function ContactPage() {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 py-16">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <MessageSquare className="w-10 h-10 text-cyan-600 dark:text-cyan-400" />
            Contact Us
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
            Have a question, feedback, or a game suggestion? We would love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* கான்டாக்ட் இன்ஃபோ */}
          <div className="space-y-6">
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex items-start gap-4">
              <div className="p-3 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl">
                <Mail className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Email Us</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">For support or business inquiries.</p>
                <a href="mailto:support@gamehub.com" className="text-cyan-600 dark:text-cyan-400 font-medium hover:underline">
                  support@gamehub.com
                </a>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex items-start gap-4">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Location</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">We are a remote team, but you can reach us online.</p>
                <p className="font-medium text-gray-900 dark:text-white">Global / Internet</p>
              </div>
            </div>
          </div>

          {/* படிவம் (Form) */}
          <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800">
            <h2 className="text-xl font-bold mb-6">Send a Message</h2>
            {/* 👇 இது வெறும் UI, பேக்எண்ட் இணைக்க வேண்டும் */}
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input type="text" className="w-full px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input type="email" className="w-full px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea rows={3} className="w-full px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" placeholder="How can we help?" />
              </div>
              <button type="button" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}