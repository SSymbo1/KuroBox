import { Signal } from '@/utils/enums/signal';
import { Website } from '@/utils/enums/website';

// 该脚本负责拦截main world的emoji接口的fetch请求的完整url并转发给background脚本
export default defineContentScript({
  matches: [Website.BBS],
  world: 'MAIN',
  runAt: 'document_start',
  main() {
    const originalFetch = window.fetch;
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = input instanceof Request
        ? input.url
        : input instanceof URL
          ? input.href
          : String(input);
      const targetUrl = url.startsWith('http')
        ? url
        : new URL(url, location.origin).href;
      if (targetUrl.includes('api/emojis/list')) {
        window.dispatchEvent(new CustomEvent(Signal.EVENT_BRIDGE, {
          detail: { type: Signal.SAVE_EMOJI, data: targetUrl },
          bubbles: true,
        }));
        console.log('[Fetch Intercepted]', targetUrl, {
          method: init?.method || 'GET',
          headers: init?.headers,
          body: init?.body,
        });
      }
      return originalFetch(input, init);
    };
  },
});
