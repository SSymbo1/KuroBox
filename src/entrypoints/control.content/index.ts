import { createApp } from 'vue';
import InjectDraggableWidget from '@/components/widget/InjectDraggableWidget.vue';
import { Website } from '@/utils/enums/website';
import '@/assets/css/tailwind.css';

// 该脚本负责注入一个可拖拽的组件至目标页面
export default defineContentScript({
  matches: [Website.BBS],
  cssInjectionMode: 'ui',
  async main(ctx) {
    const ui = await createShadowRootUi(ctx, {
      name: 'draggable-widget',
      position: 'inline',
      anchor: 'body',
      append: 'first',
      onMount: (container) => {
        const app = createApp(InjectDraggableWidget);
        app.mount(container);
        return app;
      },
      onRemove: (app) => {
        app?.unmount();
      },
    });
    ui.mount();
  },
});
