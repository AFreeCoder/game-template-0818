"use client";

import Script from 'next/script';
import { useEffect, useState } from 'react';

const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-xxxxxxxxxxxxxxxxx";

export function AdScript() {
  const [hasConsent, setHasConsent] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    // 检查用户同意状态
    const checkConsent = () => {
      try {
        const consent = localStorage.getItem('cookie-consent');
        const consentData = consent ? JSON.parse(consent) : null;
        setHasConsent(consentData?.ads === true);
      } catch {
        setHasConsent(false);
      }
    };

    checkConsent();

    // 监听同意状态变化
    const handleConsentChange = () => checkConsent();
    window.addEventListener('consent-updated', handleConsentChange);

    return () => {
      window.removeEventListener('consent-updated', handleConsentChange);
    };
  }, []);

  useEffect(() => {
    if (!hasConsent) return;

    // 延迟加载：优先加载主要内容
    const loadAds = () => {
      setShouldLoad(true);
    };

    // 使用 requestIdleCallback 或 setTimeout 延迟
    if ('requestIdleCallback' in window) {
      requestIdleCallback(loadAds, { timeout: 2000 });
    } else {
      setTimeout(loadAds, 2000);
    }
  }, [hasConsent]);

  // 如果没有同意或不应该加载，则不渲染脚本
  if (!hasConsent || !shouldLoad) {
    return null;
  }

  return (
    <>
      {/* Google AdSense 脚本 */}
      <Script
        id="adsense-script"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
        strategy="afterInteractive"
        crossOrigin="anonymous"
        onLoad={() => {
          console.log('AdSense script loaded');
        }}
        onError={(e) => {
          console.error('AdSense script failed to load:', e);
        }}
      />
      
      {/* AdSense 配置 */}
      <Script
        id="adsense-config"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.adsbygoogle = window.adsbygoogle || [];
            
            // 禁用个性化广告（隐私友好）
            window.adsbygoogle.push({
              google_ad_client: "${ADSENSE_CLIENT_ID}",
              enable_page_level_ads: false,
              overlays: {bottom: false},
              vignette: {
                autoDismiss_seconds: 5
              }
            });
          `,
        }}
      />
    </>
  );
}
