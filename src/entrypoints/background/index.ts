import { Event } from '@/utils/event';

export default defineBackground(() => {
  const backgroundEvent = new Event();
  browser.runtime.onMessage.addListener(async (message: any) => {
    return await backgroundEvent.onEventAsync(message.type, message.data);
  });
});
