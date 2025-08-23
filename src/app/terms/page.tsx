import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Wordly",
  description: "Read our terms of service to understand the rules and guidelines for using Wordly word games. Learn about your rights and responsibilities.",
  robots: "index,follow",
  alternates: {
    canonical: "https://wordly.org/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="bg-bg min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-card rounded-xl p-8 shadow-lg">
          <h1 className="text-4xl font-bold text-text mb-8">Terms of Service</h1>
          
          <div className="prose prose-lg text-gray-700 space-y-6">
            <p className="text-sm text-gray-500 mb-8">
              <strong>Effective Date:</strong> January 1, 2025<br />
              <strong>Last Updated:</strong> January 1, 2025
            </p>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using Wordly ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">2. Description of Service</h2>
              <p>
                Wordly provides free online word games and puzzles. Our service includes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Daily word puzzles and challenges</li>
                <li>Multiple game variants with different word lengths</li>
                <li>Progress tracking and statistics</li>
                <li>Educational content related to vocabulary and word games</li>
                <li>Community features for sharing and competition</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">3. User Accounts and Conduct</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold mb-2">Account Requirements:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>You must be at least 13 years old to use our service</li>
                    <li>You are responsible for maintaining the security of your account</li>
                    <li>You must provide accurate and complete information</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold mb-2">Prohibited Conduct:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Cheating, exploiting, or using automated tools</li>
                    <li>Harassing, threatening, or abusing other users</li>
                    <li>Uploading harmful, offensive, or inappropriate content</li>
                    <li>Attempting to hack, reverse engineer, or damage our service</li>
                    <li>Violating any applicable laws or regulations</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">4. Intellectual Property Rights</h2>
              <p>
                The service and its original content, features, and functionality are and will remain the exclusive property of Wordly and its licensors. The service is protected by copyright, trademark, and other laws.
              </p>
              
              <div className="bg-gray-50 p-4 rounded-lg mt-4">
                <h3 className="font-bold mb-2">User-Generated Content:</h3>
                <p>
                  By submitting content to our service, you grant us a non-exclusive, worldwide, royalty-free license to use, reproduce, modify, and distribute your content in connection with our service.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">5. Privacy and Data Protection</h2>
              <p>
                Your privacy is important to us. Our collection and use of personal information is governed by our{" "}
                <a href="/privacy" className="text-brand hover:underline">Privacy Policy</a>.
                By using our service, you consent to the collection and use of information as outlined in our Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">6. Disclaimers and Limitation of Liability</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold mb-2">Service Availability:</h3>
                  <p>
                    We strive to provide uninterrupted service but cannot guarantee 100% uptime. The service is provided "as is" without warranties of any kind.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold mb-2">Limitation of Liability:</h3>
                  <p>
                    In no event shall Wordly be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or other intangible losses.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">7. Advertising and Third-Party Content</h2>
              <p>
                Our service may display advertisements and links to third-party websites. We are not responsible for the content, accuracy, or practices of these third parties.
              </p>
              
              <div className="bg-blue-50 p-4 rounded-lg mt-4">
                <p>
                  <strong>Ad-Free Experience:</strong> We may offer premium, ad-free versions of our games in the future. Current advertising helps us keep our games free for everyone.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">8. Termination</h2>
              <p>
                We may terminate or suspend your account and access to the service immediately, without prior notice or liability, for any reason, including if you breach the Terms of Service.
              </p>
              
              <div className="space-y-2">
                <p><strong>Upon termination:</strong></p>
                <ul className="list-disc pl-6">
                  <li>Your right to use the service will cease immediately</li>
                  <li>Any data associated with your account may be deleted</li>
                  <li>You may no longer access your account or any content within it</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">9. Governing Law and Jurisdiction</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of [Your Jurisdiction], without regard to its conflict of law provisions. Any legal action or proceeding arising under these Terms will be brought exclusively in the courts of [Your Jurisdiction].
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">10. Changes to Terms</h2>
              <p>
                We reserve the right to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
              </p>
              
              <div className="bg-yellow-50 p-4 rounded-lg mt-4">
                <p>
                  <strong>Your continued use</strong> of the service after we post any modifications to the Terms constitutes acceptance of those changes.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">11. Contact Information</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p>If you have any questions about these Terms of Service, please contact us:</p>
                <ul className="mt-4 space-y-2">
                  <li><strong>Email:</strong> legal@wordly.org</li>
                  <li><strong>Website:</strong> https://wordly.org/contact</li>
                  <li><strong>Address:</strong> Wordly Legal Team, [Your Address]</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">12. Severability</h2>
              <p>
                If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law, and the remaining provisions will continue in full force and effect.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
