"use client";

// 广告位性能监控
export class AdPerformanceMonitor {
  private observations: Map<string, {
    loadTime: number;
    viewTime: number;
    clsImpact: number;
    visible: boolean;
  }> = new Map();

  private clsObserver?: PerformanceObserver;

  constructor() {
    this.initCLSObserver();
  }

  // 初始化CLS监控
  private initCLSObserver() {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;

    try {
      this.clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'layout-shift' && !entry.hadRecentInput) {
            // 检查是否与广告相关的布局偏移
            this.trackLayoutShift(entry.value);
          }
        }
      });

      this.clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (error) {
      console.warn('CLS monitoring not available:', error);
    }
  }

  // 跟踪广告加载开始
  startAdLoad(adId: string) {
    const now = performance.now();
    this.observations.set(adId, {
      loadTime: now,
      viewTime: 0,
      clsImpact: 0,
      visible: false,
    });
  }

  // 跟踪广告加载完成
  finishAdLoad(adId: string) {
    const observation = this.observations.get(adId);
    if (observation) {
      observation.loadTime = performance.now() - observation.loadTime;
    }
  }

  // 跟踪广告可见性
  trackAdVisibility(adId: string, isVisible: boolean) {
    const observation = this.observations.get(adId);
    if (observation) {
      if (isVisible && !observation.visible) {
        observation.viewTime = performance.now();
      } else if (!isVisible && observation.visible) {
        observation.viewTime = performance.now() - observation.viewTime;
      }
      observation.visible = isVisible;
    }
  }

  // 跟踪布局偏移
  private trackLayoutShift(clsValue: number) {
    // 简单启发式：将CLS分配给最近加载的广告
    const recentAds = Array.from(this.observations.entries())
      .filter(([_, obs]) => performance.now() - obs.loadTime < 5000)
      .sort(([_, a], [__, b]) => b.loadTime - a.loadTime);

    if (recentAds.length > 0) {
      const [adId, observation] = recentAds[0];
      observation.clsImpact += clsValue;
    }
  }

  // 获取广告性能报告
  getPerformanceReport(): Record<string, any> {
    const report: Record<string, any> = {};
    
    for (const [adId, observation] of this.observations) {
      report[adId] = {
        loadTime: Math.round(observation.loadTime),
        viewTime: Math.round(observation.viewTime),
        clsImpact: Number(observation.clsImpact.toFixed(4)),
        status: observation.visible ? 'visible' : 'hidden',
      };
    }

    return report;
  }

  // 检查是否有性能问题
  hasPerformanceIssues(): boolean {
    for (const [_, observation] of this.observations) {
      if (observation.loadTime > 3000) return true; // 加载时间超过3秒
      if (observation.clsImpact > 0.1) return true; // CLS超过0.1
    }
    return false;
  }

  // 清理监控器
  destroy() {
    if (this.clsObserver) {
      this.clsObserver.disconnect();
    }
    this.observations.clear();
  }
}

// 全局性能监控实例
export const globalAdPerformanceMonitor = new AdPerformanceMonitor();

// 广告位性能指标收集
export function reportAdMetrics(adId: string, metrics: {
  loadTime?: number;
  renderTime?: number;
  viewabilityScore?: number;
  clsImpact?: number;
}) {
  // 发送到分析服务
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'ad_performance', {
      ad_id: adId,
      load_time: metrics.loadTime,
      render_time: metrics.renderTime,
      viewability_score: metrics.viewabilityScore,
      cls_impact: metrics.clsImpact,
    });
  }

  // 控制台输出（开发环境）
  if (process.env.NODE_ENV === 'development') {
    console.log(`Ad Performance [${adId}]:`, metrics);
  }
}
