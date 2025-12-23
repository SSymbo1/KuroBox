import type { BackgroundService } from '../backgroundService';
import { blobToDataURL, heyboxEmojiExtract, heyboxPostMediaExtract } from '@/utils/fetch';
import { packageHeyboxEmojies, packageHeyboxPostMedia } from '@/utils/package';

export class CommonBackground implements BackgroundService {
  /**
   * 将从小黑盒表情包接口提取到的表情包url保存到LocalStorage中供其他脚本调用
   * @param emojiApi - 表情包的API地址
   * @returns Promise<void> - 无返回值
   */
  async saveEmojiLocal(emojiApi: string): Promise<void> {
    const emojiImage = await heyboxEmojiExtract(emojiApi);
    const storageEmoji = await storage.getItem('local:emoji');
    if (emojiImage.length === 0 && storageEmoji) {
      return;
    }
    await storage.setItem('local:emoji', emojiImage);
  }

  /**
   * 将从小黑盒帖子接口获取的帖子媒体数据保存到LocalStorage中供其他脚本调用
   * @param postsApi - 帖子的API链接地址
   * @returns Promise<void> - 返回一个Promise对象，表示异步操作完成
   */
  async savePostsLocal(postsApi: string): Promise<void> {
    const postMedia = await heyboxPostMediaExtract(postsApi);
    await storage.setItem('local:post', postMedia);
  }

  /**
   * 从浏览器LocalStorage获取表情包数据，打包成ZIP文件并触发下载
   * @returns {Promise<void>} 无返回值的Promise
   * @throws {Error} 当表情包打包失败或下载出错时抛出错误
   */
  async emojiPackageDownload(): Promise<void> {
    const emoji = await storage.getItem('local:emoji');
    const emojiBlob = await packageHeyboxEmojies(emoji as Emoji[]);
    if (emojiBlob) {
      const dataUrl = await blobToDataURL(emojiBlob);
      browser.downloads.download({
        url: dataUrl,
        filename: 'heybox-emojis.zip',
        saveAs: true,
        conflictAction: 'uniquify',
      }).then((downloadId) => {
        browser.downloads.onChanged.addListener(function listener({ id, state }) {
          if (id === downloadId && state?.current === 'complete') {
            browser.downloads.onChanged.removeListener(listener);
          }
        });
      }).catch((err) => {
        console.error(`enable download error:${err}`);
        URL.revokeObjectURL(dataUrl);
      });
    } else {
      console.error('emoji package error');
    }
  }

  /**
   * 从浏览器LocalStorage获取帖子媒体数据，打包成ZIP文件并触发下载
   * @returns {Promise<void>} 无返回值的Promise
   * @throws {Error} 当表情包打包失败或下载出错时抛出错误
   */
  async postMediaPackageDownload(): Promise<void> {
    const post = await storage.getItem('local:post');
    console.log(`${(post as PostMedia).post.title}.zip`);
    const postBlob = await packageHeyboxPostMedia(post as PostMedia);
    if (postBlob) {
      const dataUrl = await blobToDataURL(postBlob);
      browser.downloads.download({
        url: dataUrl,
        filename: `${(post as PostMedia).post.title}.zip`,
        saveAs: true,
        conflictAction: 'uniquify',
      }).then((downloadId) => {
        browser.downloads.onChanged.addListener(function listener({ id, state }) {
          if (id === downloadId && state?.current === 'complete') {
            browser.downloads.onChanged.removeListener(listener);
          }
        });
      }).catch((err) => {
        console.error(`enable download error:${err}`);
        URL.revokeObjectURL(dataUrl);
      });
    } else {
      console.error('post package error');
    }
  }
}
