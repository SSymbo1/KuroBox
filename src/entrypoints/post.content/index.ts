import { Signal } from '@/utils/enums/signal';
import { Website } from '@/utils/enums/website';

// 该脚本负责拦截main world的帖子详情接口的fetch请求的完整url并转发给background脚本
export default defineContentScript({
  matches: [Website.BBS],
  world: 'MAIN',
  runAt: 'document_start',
  main() {
    const LOCK_KEY = '__post_fetch_interceptor__';
    // 如果在window对象上存在该键则不执行脚本
    if ((window as unknown as Record<string, boolean>)[LOCK_KEY])
      return;
    // 不存在则在window对象上添加该键
    (window as unknown as Record<string, boolean>)[LOCK_KEY] = true;
    const originalFetch = window.fetch;
    window.fetch = async function (input: RequestInfo | URL, init?: RequestInit) {
      // 提取并转换为字符串URL
      const url = input instanceof Request
        ? input.url
        : input instanceof URL
          ? input.href
          : String(input);
      // 将相对URL转为绝对URL
      const targetUrl = url.startsWith('http')
        ? url
        : new URL(url, location.origin).href;
      // heybox SPA当前页面是否为贴详情页面且fetch请求是否为目标接口
      if (location.pathname.startsWith('/app/bbs/link/') && targetUrl.includes('/app/link/tree')) {
        window.dispatchEvent(new CustomEvent(Signal.EVENT_BRIDGE, {
          detail: { type: Signal.SAVE_POST_MEDIA, data: targetUrl },
          bubbles: true,
        }));
        console.log('[Fetch Intercepted]', targetUrl, {
          method: init?.method || 'GET',
          headers: init?.headers,
          body: init?.body,
        });
      }
      return originalFetch.call(this, input, init);
    };
  },
});
