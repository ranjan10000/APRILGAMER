import { Gamepad2, ShieldCheck, Heart, Zap, Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — AprilGamer",
  description: "Learn more about AprilGamer, our mission, and why we build free browser games.",
};

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 py-16">
        
        {/* ஹெடர் செக்ஷன் */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-cyan-50 dark:bg-cyan-900/30 rounded-2xl">
              <Gamepad2 className="w-12 h-12 text-cyan-600 dark:text-cyan-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About AprilGamer</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We are dedicated to bringing you the best free browser games. No downloads, no sign-ups. Just pure gaming fun.
          </p>
        </div>

        {/* கன்டென்ட் செக்ஷன் */}
        <div className="space-y-8">
          
          <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <Zap className="w-6 h-6 text-yellow-500" />
              Our Mission
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              At AprilGamer, our mission is simple: to provide instant entertainment to anyone, anywhere. We believe that gaming should be accessible to everyone without the hassle of downloading huge files or creating accounts. Whether you have five minutes or an hour to spare, our collection of classic and modern browser games is here for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800">
              <h2 className="text-xl font-bold mb-3 flex items-center gap-3">
                <Heart className="w-5 h-5 text-red-500" />
                Built for Fun
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Every game on our platform is hand-picked or developed with care. We focus on smooth performance, beautiful design, and engaging gameplay that works flawlessly on both desktop and mobile.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800">
              <h2 className="text-xl font-bold mb-3 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                100% Free & Safe
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Our games are completely free to play. We prioritize your security and privacy, ensuring a safe gaming environment without intrusive downloads or hidden fees.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <Users className="w-6 h-6 text-purple-500" />
              Join the Community
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              We are constantly updating our library with new games and features. If you have a game suggestion, a bug report, or just want to say hi, feel free to reach out to us through our Contact page. Happy gaming!
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}