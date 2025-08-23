"use client";
import React from "react";

export function CookieConsentBanner() {
  const [showBanner, setShowBanner] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    // 检查用户是否已经做出同意选择
    try {
      const consent = localStorage.getItem('cookie-consent');
      if (!consent) {
        setShowBanner(true);
        // 延迟显示以避免突兀的出现
        setTimeout(() => setIsVisible(true), 1000);
      }
    } catch (error) {
      // localStorage不可用时默认显示横幅
      setShowBanner(true);
      setTimeout(() => setIsVisible(true), 1000);
    }
  }, []);

  const handleAcceptAll = () => {
    const consentData = {
      essential: true,
      analytics: true,
      timestamp: new Date().toISOString(),
    };
    
    try {
      localStorage.setItem('cookie-consent', JSON.stringify(consentData));
      // 触发全局事件通知其他组件
      window.dispatchEvent(new CustomEvent('consent-updated', { detail: consentData }));
    } catch (error) {
      console.warn('Unable to save consent preferences');
    }
    
    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300);
  };

  const handleAcceptEssential = () => {
    const consentData = {
      essential: true,
      analytics: false,
      timestamp: new Date().toISOString(),
    };
    
    try {
      localStorage.setItem('cookie-consent', JSON.stringify(consentData));
      window.dispatchEvent(new CustomEvent('consent-updated', { detail: consentData }));
    } catch (error) {
      console.warn('Unable to save consent preferences');
    }
    
    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300);
  };

  if (!showBanner) return null;

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-2xl transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-start gap-3">
              <div className="text-2xl">🍪</div>
              <div>
                <h3 className="font-bold text-text mb-2">We use cookies to enhance your experience</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We use essential cookies to make our site work. We'd also like to set optional analytics cookies to help us improve our site. 
                  You can manage your preferences or learn more in our{" "}
                  <a href="/privacy" className="text-brand hover:underline">Privacy Policy</a>.
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={handleAcceptEssential}
              className="px-4 py-2 border border-border rounded-lg text-text hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              Essential Only
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-6 py-2 bg-brand text-brand-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
