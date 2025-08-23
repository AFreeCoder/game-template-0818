"use client";
import { homepageContent } from "@/config/homepage-content";
import { brandConfig } from "@/config/brand-config";

export function Footer() {
  const feedbackEmail = homepageContent.footer.feedbackEmail;
  
  return (
    <footer className="bg-gray-100 border-t border-border py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center items-center gap-6 text-gray-600">
          <span>{brandConfig.company.copyright} © {brandConfig.company.year}</span>
          <span className="text-gray-400">|</span>
          <a 
            href={`mailto:${feedbackEmail}?subject=Wordly Feedback`} 
            className="hover:text-brand transition-colors"
          >
            Feedback
          </a>
          <span className="text-gray-400">|</span>
          <a href="/privacy" className="hover:text-brand transition-colors">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
