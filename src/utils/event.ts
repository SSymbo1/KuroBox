import { CommonBackground } from '@/entrypoints/background/services/impl/commonBackground';
import { Signal } from '@/utils/enums/signal';

export class Event {
  private eventMap: Map<string, Array<(...args: any[]) => any>> = new Map();
  private backgroundService = new CommonBackground();

  constructor() {
    this.eventRegister(Signal.SAVE_EMOJI, this.backgroundService.saveEmojiLocal);
    this.eventRegister(Signal.SAVE_POST_MEDIA, this.backgroundService.savePostsLocal);
    this.eventRegister(Signal.DOWNLOAD_EMOJI, this.backgroundService.emojiPackageDownload);
    this.eventRegister(Signal.DOWNLOAD_POST_MEDIA, this.backgroundService.postMediaPackageDownload);
  }

  /**
   * 异步触发指定名称的事件处理器
   * @param {string} name - 事件名称
   * @param {...any[]} args - 传递给事件处理器的参数列表
   * @returns {Promise<any[]>} 返回一个Promise，解析为所有事件处理器的返回值数组
   */
  public async onEventAsync(name: string, ...args: any[]): Promise<any[]> {
    const handlers = this.eventMap.get(name);
    if (!handlers || handlers.length === 0) {
      return [];
    }
    const promises = handlers.map(handler => Promise.resolve(handler.apply(this, args)));
    return Promise.all(promises);
  }

  /**
   * 注册事件处理器
   * @param name - 事件名称
   * @param handler - 事件处理函数，接收任意参数并返回任意值
   * @description 将事件处理函数添加到指定名称的事件列表中。如果该名称的事件列表不存在，则创建新列表
   */
  private eventRegister(name: string, handler: (...args: any[]) => any) {
    if (!this.eventMap.has(name)) {
      this.eventMap.set(name, []);
    }
    this.eventMap.get(name)!.push(handler);
  }
}
