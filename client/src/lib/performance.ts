// Performance monitoring and optimization utilities

export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private frameCount = 0;
  private lastTime = performance.now();
  private fps = 0;
  private memoryUsage: number[] = [];
  private maxMemorySamples = 60; // Keep 60 samples (1 minute at 1fps)

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  update(): void {
    this.frameCount++;
    const currentTime = performance.now();
    
    if (currentTime - this.lastTime >= 1000) {
      this.fps = Math.round((this.frameCount * 1000) / (currentTime - this.lastTime));
      this.frameCount = 0;
      this.lastTime = currentTime;
      
      // Track memory usage
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        this.memoryUsage.push(memory.usedJSHeapSize);
        if (this.memoryUsage.length > this.maxMemorySamples) {
          this.memoryUsage.shift();
        }
      }
    }
  }

  getFPS(): number {
    return this.fps;
  }

  getAverageMemoryUsage(): number {
    if (this.memoryUsage.length === 0) return 0;
    return this.memoryUsage.reduce((a, b) => a + b, 0) / this.memoryUsage.length;
  }

  getMemoryTrend(): 'increasing' | 'decreasing' | 'stable' {
    if (this.memoryUsage.length < 10) return 'stable';
    
    const recent = this.memoryUsage.slice(-10);
    const older = this.memoryUsage.slice(-20, -10);
    
    if (recent.length === 0 || older.length === 0) return 'stable';
    
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
    
    const diff = (recentAvg - olderAvg) / olderAvg;
    
    if (diff > 0.1) return 'increasing';
    if (diff < -0.1) return 'decreasing';
    return 'stable';
  }

  isPerformanceGood(): boolean {
    return this.fps >= 30 && this.getMemoryTrend() !== 'increasing';
  }
}

// Error boundary for React components
export class GameErrorBoundary extends Error {
  public componentStack: string;
  public errorInfo: any;

  constructor(message: string, componentStack: string, errorInfo: any) {
    super(message);
    this.name = 'GameErrorBoundary';
    this.componentStack = componentStack;
    this.errorInfo = errorInfo;
  }
}

// Resource cleanup utility
export class ResourceManager {
  private static resources: Set<() => void> = new Set();

  static register(cleanup: () => void): void {
    this.resources.add(cleanup);
  }

  static unregister(cleanup: () => void): void {
    this.resources.delete(cleanup);
  }

  static cleanupAll(): void {
    this.resources.forEach(cleanup => {
      try {
        cleanup();
      } catch (error) {
        console.error('Error during resource cleanup:', error);
      }
    });
    this.resources.clear();
  }
}

// Frame rate limiter
export class FrameRateLimiter {
  private lastFrameTime = 0;
  private targetFPS: number;
  private frameInterval: number;

  constructor(targetFPS: number = 60) {
    this.targetFPS = targetFPS;
    this.frameInterval = 1000 / targetFPS;
  }

  shouldUpdate(): boolean {
    const now = performance.now();
    if (now - this.lastFrameTime >= this.frameInterval) {
      this.lastFrameTime = now;
      return true;
    }
    return false;
  }

  setTargetFPS(fps: number): void {
    this.targetFPS = fps;
    this.frameInterval = 1000 / fps;
  }
}

// Memory leak detection
export class MemoryLeakDetector {
  private static objects: WeakMap<object, number> = new WeakMap();
  private static objectCount = 0;

  static track(obj: object): void {
    this.objects.set(obj, this.objectCount++);
  }

  static getObjectCount(): number {
    return this.objectCount;
  }

  static checkForLeaks(): { count: number; potentialLeaks: boolean } {
    const count = this.objectCount;
    const potentialLeaks = count > 1000; // Arbitrary threshold
    
    return { count, potentialLeaks };
  }
}

// Performance optimization hooks
export const usePerformanceOptimization = () => {
  const monitor = PerformanceMonitor.getInstance();
  const frameLimiter = new FrameRateLimiter(60);

  return {
    monitor,
    frameLimiter,
    shouldUpdate: () => frameLimiter.shouldUpdate(),
    updatePerformance: () => monitor.update(),
    getFPS: () => monitor.getFPS(),
    isPerformanceGood: () => monitor.isPerformanceGood()
  };
};
