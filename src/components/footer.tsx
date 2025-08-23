export function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-border py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4">
          <p className="text-gray-600">
            Wordly.org © 2025
          </p>
          
          <div className="flex justify-center gap-8">
            <a href="/feedback" className="text-gray-600 hover:text-brand transition-colors">
              Feedback
            </a>
            <a href="/privacy" className="text-gray-600 hover:text-brand transition-colors">
              Privacy Policy
            </a>
          </div>
          
          <div className="text-sm text-gray-500">
            <p>Your browser is outdated, we recommend updating it to the latest version</p>
            <p>or using another more modern one.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
