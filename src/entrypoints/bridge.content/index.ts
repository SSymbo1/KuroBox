import { Signal } from '@/utils/enums/signal';
import { Website } from '@/utils/enums/website';

// 该脚本负责将注入到main world的脚本触发的自定义信号转发给background脚本
export default defineContentScript({
  matches: [Website.BBS],
  runAt: 'document_start',
  main() {
    // 触发后台脚本指定事件
    window.addEventListener(Signal.EVENT_BRIDGE, async (event: Event) => {
      const customEvent = event as CustomEvent<BackgroundBridgeDetail>;
      const { type, data } = customEvent.detail;
      await browser.runtime.sendMessage({
        type,
        data,
      });
    });
    window.addEventListener('click', (event) => {
      const target = event.target as Element;
      if (target && target.localName !== 'post-widget') {
        window.dispatchEvent(new CustomEvent(Signal.WINDOW_CLICK));
      }
    });
  },
});
