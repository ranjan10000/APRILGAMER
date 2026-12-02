import { Shield, Lock, Eye, Cookie } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — AprilGamer",
  description: "Read the Privacy Policy of AprilGamer. Learn how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 py-16">
        
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
            <Shield className="w-10 h-10 text-cyan-600 dark:text-cyan-400" />
            Privacy Policy
          </h1>
          {/* 👇 new Date() நீக்கப்பட்டு, நிலையான டெக்ஸ்ட் வைக்கப்பட்டுள்ளது */}
          <p className="text-gray-500 dark:text-gray-400">Last updated: November 2026</p>
        </div>

        <div className="space-y-10 text-gray-700 dark:text-gray-300">
          
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-500" />
              1. Information We Collect
            </h2>
            <p className="leading-relaxed">
              AprilGamer is designed to be played without creating an account. We do not collect personal information such as your name, email address, or phone number. We may collect non-personal data like browser type, device type, and gameplay statistics to improve our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Cookie className="w-5 h-5 text-yellow-500" />
              2. Cookies & Local Storage
            </h2>
            <p className="leading-relaxed">
              We use browser local storage to save your game preferences (like Dark/Light mode and high scores). We may also use cookies for analytics purposes to understand how users interact with our site. You can disable cookies in your browser settings at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Lock className="w-5 h-5 text-green-500" />
              3. Data Security
            </h2>
            <p className="leading-relaxed">
              Because we do not collect personal data, the risk of your personal information being compromised is minimal. Our website uses HTTPS encryption to ensure that any data transferred between your browser and our server remains secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">4. Third-Party Links</h2>
            <p className="leading-relaxed">
              Our site may contain links to third-party websites or embedded games. We are not responsible for the privacy practices of these external sites. We encourage you to read their privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">5. Changes to This Policy</h2>
            <p className="leading-relaxed">
              We may update our Privacy Policy from time to time. Any changes will be posted on this page. By continuing to use AprilGamer, you agree to the updated terms.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}