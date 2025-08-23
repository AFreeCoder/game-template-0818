"use client";

// 广告脚本加载状态管理
let adsScriptLoaded = false;
let adsScriptLoading = false;
let adsScriptCallbacks: (() => void)[] = [];

// Google AdSense配置
const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-xxxxxxxxxxxxxxxxx"; // 替换为实际的AdSense客户端ID

// 检查用户是否同意了广告Cookie
export function hasAdsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  
  try {
    const consent = localStorage.getItem('cookie-consent');
    const consentData = consent ? JSON.parse(consent) : null;
    return consentData?.ads === true;
  } catch {
    return false;
  }
}

// 延迟加载AdSense脚本（首屏优化）
export function loadAdsenseScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    // 如果用户没有同意广告，则不加载
    if (!hasAdsConsent()) {
      reject(new Error('Ads consent not granted'));
      return;
    }

    // 如果已经加载完成
    if (adsScriptLoaded) {
      resolve();
      return;
    }

    // 如果正在加载，添加到回调队列
    if (adsScriptLoading) {
      adsScriptCallbacks.push(resolve);
      return;
    }

    adsScriptLoading = true;

    // 延迟加载：等待主要内容渲染完成
    const loadScript = () => {
      const script = document.createElement('script');
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
      script.async = true;
      script.crossOrigin = 'anonymous';
      
      script.onload = () => {
        adsScriptLoaded = true;
        adsScriptLoading = false;
        
        // 执行所有等待的回调
        adsScriptCallbacks.forEach(callback => callback());
        adsScriptCallbacks = [];
        
        resolve();
      };
      
      script.onerror = () => {
        adsScriptLoading = false;
        reject(new Error('Failed to load AdSense script'));
      };
      
      document.head.appendChild(script);
    };

    // 使用 requestIdleCallback 或 setTimeout 延迟加载
    if ('requestIdleCallback' in window) {
      requestIdleCallback(loadScript, { timeout: 2000 });
    } else {
      setTimeout(loadScript, 2000);
    }
  });
}

// 推送广告到AdSense
export function pushAd(): void {
  if (typeof window !== 'undefined' && window.adsbygoogle) {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error('Error pushing ad:', error);
    }
  }
}

// 广告尺寸配置
export const AD_SIZES = {
  banner: { width: 728, height: 90 },
  leaderboard: { width: 728, height: 90 },
  rectangle: { width: 300, height: 250 },
  mobile_banner: { width: 320, height: 50 },
  large_mobile_banner: { width: 320, height: 100 },
  responsive: { width: '100%', height: 'auto' }, // 但仍需最小高度
} as const;

// 获取响应式广告尺寸
export function getResponsiveAdSize(): { width: number; height: number } {
  if (typeof window === 'undefined') return AD_SIZES.rectangle;
  
  const width = window.innerWidth;
  
  if (width < 768) {
    return AD_SIZES.large_mobile_banner;
  } else if (width < 1024) {
    return AD_SIZES.rectangle;
  } else {
    return AD_SIZES.leaderboard;
  }
}

// 检查广告阻断器
export function isAdBlockerEnabled(): Promise<boolean> {
  return new Promise((resolve) => {
    const testAd = document.createElement('div');
    testAd.innerHTML = '&nbsp;';
    testAd.className = 'adsbox';
    testAd.style.position = 'absolute';
    testAd.style.left = '-999px';
    testAd.style.width = '1px';
    testAd.style.height = '1px';
    
    document.body.appendChild(testAd);
    
    setTimeout(() => {
      const isBlocked = testAd.offsetHeight === 0;
      document.body.removeChild(testAd);
      resolve(isBlocked);
    }, 100);
  });
}

// 全局类型声明
declare global {
  interface Window {
    adsbygoogle: any[];
  }
}
