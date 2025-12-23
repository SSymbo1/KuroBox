import { createApp } from 'vue';
import PostPageInjectWidget from '@/components/widget/PostPageInjectWidget.vue';
import { Website } from '@/utils/enums/website';
import '@/assets/css/tailwind.css';

// 该脚本负责在帖子详情界面插入导出帖子资源和分享按钮
export default defineContentScript({
  matches: [Website.BBS],
  cssInjectionMode: 'ui',
  async main(ctx) {
    const ui = await createPostContentUI(ctx);
    const mountIfLocalPostPage = () => {
      if (window.location.href.includes('/app/bbs/link/')) {
        ui.mount();
      }
    };
    mountIfLocalPostPage();
    ctx.addEventListener(window, 'wxt:locationchange', mountIfLocalPostPage);
  },
});
async function createPostContentUI(ctx: any) {
  return await createShadowRootUi(ctx, {
    name: 'post-widget',
    position: 'inline',
    anchor: '.page-header__other-trans',
    onMount: (container) => {
      container.style.marginLeft = '16px';
      const app = createApp(PostPageInjectWidget);
      app.mount(container);
      return app;
    },
    onRemove: (app) => {
      app?.unmount();
    },
  });
}
