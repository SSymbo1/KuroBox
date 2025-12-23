import { Website } from '@/utils/enums/website';
import style from './style.css?inline';

let styleElement: HTMLStyleElement | null = null;
// 该脚本负责将暗色主题css注入到目标页面
export default defineContentScript({
  matches: [Website.BBS],
  async main() {
    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.textContent = style;
      document.head.appendChild(styleElement);
    }
  },
});
