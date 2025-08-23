// 广告位配置管理
export interface AdPlacement {
  id: string;
  size: 'banner' | 'leaderboard' | 'rectangle' | 'mobile_banner' | 'large_mobile_banner' | 'responsive';
  position: 'above_fold' | 'below_fold';
  priority: 'high' | 'medium' | 'low';
  allowedPages: string[];
  minViewportHeight?: number;
  maxAdsPerScreen?: number;
}

// 广告位配置
export const adPlacements: AdPlacement[] = [
  {
    id: 'AD-1',
    size: 'rectangle',
    position: 'below_fold',
    priority: 'high',
    allowedPages: ['/'],
    maxAdsPerScreen: 1,
  },
  {
    id: 'AD-2',
    size: 'leaderboard',
    position: 'below_fold', 
    priority: 'medium',
    allowedPages: ['/'],
    minViewportHeight: 800,
  },
  {
    id: 'AD-3',
    size: 'rectangle',
    position: 'below_fold',
    priority: 'medium',
    allowedPages: ['/'],
  },
  {
    id: 'AD-4',
    size: 'banner',
    position: 'below_fold',
    priority: 'low',
    allowedPages: ['/'],
  },
  {
    id: 'GAME-AD-1',
    size: 'rectangle',
    position: 'below_fold',
    priority: 'high',
    allowedPages: ['/games/*'],
  },
  {
    id: 'GAME-AD-2',
    size: 'banner',
    position: 'below_fold',
    priority: 'medium',
    allowedPages: ['/games/*'],
  },
];

// 获取页面允许的广告位
export function getAllowedAdsForPage(pathname: string): AdPlacement[] {
  return adPlacements.filter(ad => {
    return ad.allowedPages.some(allowedPage => {
      if (allowedPage.endsWith('/*')) {
        const basePath = allowedPage.slice(0, -2);
        return pathname.startsWith(basePath);
      }
      return pathname === allowedPage;
    });
  });
}

// 检查广告密度（每屏最多广告数）
export function checkAdDensity(visibleAds: string[], newAdId: string): boolean {
  const placement = adPlacements.find(ad => ad.id === newAdId);
  if (!placement?.maxAdsPerScreen) return true;
  
  return visibleAds.length < placement.maxAdsPerScreen;
}

// 获取响应式广告尺寸建议
export function getResponsiveAdSize(viewportWidth: number): AdPlacement['size'] {
  if (viewportWidth < 480) {
    return 'mobile_banner';
  } else if (viewportWidth < 768) {
    return 'large_mobile_banner';
  } else if (viewportWidth < 1024) {
    return 'rectangle';
  } else {
    return 'leaderboard';
  }
}

// 广告位性能预算
export const AD_PERFORMANCE_BUDGET = {
  maxLoadTime: 3000, // 3秒最大加载时间
  maxCLS: 0.1, // 最大累积布局偏移
  firstScreenDelay: 1500, // 首屏广告延迟时间
  lazyLoadThreshold: 100, // 懒加载触发距离（px）
  maxConcurrentLoads: 2, // 最大并发加载数
};

// 广告加载优先级队列
export class AdLoadQueue {
  private queue: Array<{ id: string; priority: number; callback: () => void }> = [];
  private loading = 0;
  private maxConcurrent = AD_PERFORMANCE_BUDGET.maxConcurrentLoads;

  add(id: string, priority: 'high' | 'medium' | 'low', callback: () => void) {
    const priorityValue = { high: 3, medium: 2, low: 1 }[priority];
    
    this.queue.push({ id, priority: priorityValue, callback });
    this.queue.sort((a, b) => b.priority - a.priority);
    
    this.processQueue();
  }

  private processQueue() {
    if (this.loading >= this.maxConcurrent || this.queue.length === 0) {
      return;
    }

    const next = this.queue.shift();
    if (next) {
      this.loading++;
      
      const finishCallback = () => {
        this.loading--;
        this.processQueue();
      };

      try {
        next.callback();
        // 模拟异步加载完成
        setTimeout(finishCallback, 100);
      } catch {
        finishCallback();
      }
    }
  }
}

// 全局广告队列实例
export const globalAdQueue = new AdLoadQueue();
