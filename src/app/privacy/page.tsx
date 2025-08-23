import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Wordly",
  description: "Learn how Wordly collects, uses, and protects your personal information. Our comprehensive privacy policy explains your rights and our data practices.",
  robots: "index,follow",
  alternates: {
    canonical: "https://wordly.org/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="bg-bg min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-card rounded-xl p-8 shadow-lg">
          <h1 className="text-4xl font-bold text-text mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg text-gray-700 space-y-6">
            <p className="text-sm text-gray-500 mb-8">
              <strong>Effective Date:</strong> January 1, 2025<br />
              <strong>Last Updated:</strong> January 1, 2025
            </p>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">1. Information We Collect</h2>
              <p>
                We collect minimal information to provide you with the best word game experience:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Game Data:</strong> Your game progress, scores, and preferences stored locally in your browser</li>
                <li><strong>Usage Analytics:</strong> Anonymous data about how you use our games to improve our service</li>
                <li><strong>Technical Information:</strong> Browser type, device type, and general location for optimization</li>
                <li><strong>Cookies:</strong> Small files to remember your preferences and provide personalized experience</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">2. How We Use Your Information</h2>
              <p>We use collected information for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Providing and improving our word games</li>
                <li>Personalizing your gaming experience</li>
                <li>Analyzing usage patterns to enhance our service</li>
                <li>Displaying relevant advertisements (with your consent)</li>
                <li>Communicating important updates about our service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">3. Cookies and Tracking</h2>
              <p>
                We use cookies and similar tracking technologies to enhance your experience. You can manage your cookie preferences through our cookie consent banner or your browser settings.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mt-4">
                <h3 className="font-bold mb-2">Types of Cookies:</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li><strong>Essential Cookies:</strong> Required for basic site functionality</li>
                  <li><strong>Performance Cookies:</strong> Help us understand how you use our site</li>
                  <li><strong>Functionality Cookies:</strong> Remember your preferences and settings</li>
                  <li><strong>Advertising Cookies:</strong> Deliver relevant ads (requires consent)</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">4. Data Sharing and Third Parties</h2>
              <p>
                We do not sell your personal data. We may share anonymous, aggregated data with:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Analytics Providers:</strong> Google Analytics (anonymized data)</li>
                <li><strong>Advertising Partners:</strong> For relevant ad display (with your consent)</li>
                <li><strong>Service Providers:</strong> Technical support and hosting services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">5. Your Rights (GDPR)</h2>
              <p>Under GDPR, you have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Access:</strong> Request a copy of your personal data</li>
                <li><strong>Rectification:</strong> Correct inaccurate personal data</li>
                <li><strong>Erasure:</strong> Request deletion of your personal data</li>
                <li><strong>Portability:</strong> Receive your data in a portable format</li>
                <li><strong>Object:</strong> Object to processing of your personal data</li>
                <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing</li>
              </ul>
              
              <div className="bg-blue-50 p-4 rounded-lg mt-4">
                <p>
                  <strong>To exercise your rights:</strong> Contact us at{" "}
                  <a href="mailto:privacy@wordly.org" className="text-brand hover:underline">
                    privacy@wordly.org
                  </a>
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">6. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">7. Data Retention</h2>
              <p>
                We retain personal data only as long as necessary for the purposes outlined in this policy or as required by law. Game data stored locally in your browser is under your control.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">8. Children's Privacy</h2>
              <p>
                Our service is not directed to children under 13. We do not knowingly collect personal data from children under 13. If you are a parent and believe your child has provided us with personal data, please contact us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">9. International Data Transfers</h2>
              <p>
                Your data may be processed in countries outside the EEA. We ensure appropriate safeguards are in place to protect your data in accordance with GDPR requirements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">10. Changes to This Policy</h2>
              <p>
                We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last Updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">11. Contact Us</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p>If you have any questions about this Privacy Policy, please contact us:</p>
                <ul className="mt-4 space-y-2">
                  <li><strong>Email:</strong> privacy@wordly.org</li>
                  <li><strong>Website:</strong> https://wordly.org/contact</li>
                  <li><strong>Address:</strong> Wordly Privacy Team, [Your Address]</li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
