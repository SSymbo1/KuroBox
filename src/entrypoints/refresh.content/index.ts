import { Website } from '@/utils/enums/website';

// 该脚本负责为返回顶部按钮挂载一个刷新帖子功能
export default defineContentScript({
  matches: [Website.BBS],
  runAt: 'document_idle',
  main() {
    console.log('refresh content script loaded');
  },
});
