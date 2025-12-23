import JSZip from 'jszip';

/**
 * 将heybox的emoji表情图片打包成ZIP文件
 * @param emoji - emoji表情数组，每个emoji包含name和img属性
 * @returns 返回打包后的Blob对象，如果打包失败则返回null
 * @throws 当获取emoji图片失败时抛出错误
 */
export async function packageHeyboxEmojies(emoji: Emoji[]): Promise<Blob | null> {
  try {
    const zip = new JSZip();
    const emojiFetch = emoji.map(async (image) => {
      const response = await fetch(image.img);
      if (!response.ok) {
        throw new Error(`fetch emoji failed:${image.img}`);
      }
      const blob = await response.blob();
      zip.file(`${image.name}.png`, blob);
    });
    await Promise.all(emojiFetch);
    const zipBlob = await zip.generateAsync({
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 5 },
    });
    return zipBlob;
  } catch (err) {
    console.error(err);
    return null;
  }
/**
 * 将heybox用户发布贴中的媒体资源打包成ZIP文件
 * @param media - PostMedia对象
 * @returns 返回打包后的Blob对象，如果打包失败则返回null
 * @throws 当获取媒体资源失败时抛出错误
 */
}
export async function packageHeyboxPostMedia(media: PostMedia): Promise<Blob | null> {
  try {
    const zip = new JSZip();
    console.log(media);
    const mediaFetch = media.url.map(async (url) => {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`fetch post media failed:${url}`);
      }
      const blob = await response.blob();
      if (url.includes('.mp4?')) {
        const videoMedia = url.slice(url.indexOf('/bbs/') + 5);
        const videoMediaName = videoMedia.slice(0, videoMedia.indexOf('.mp4?') + 4);
        zip.file(videoMediaName.replace(/\//g, '_'), blob);
      } else {
        const imageMediaName = url.match(/\/bbs\/(\d+\/\d+\/\d+\/[^?]+)/);
        if (imageMediaName) {
          zip.file(imageMediaName[1].replace(/\//g, '_'), blob);
        } else {
          console.error(`unknown media type:${url}`);
        }
      }
    });
    await Promise.all(mediaFetch);
    const zipBlob = await zip.generateAsync({
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 5 },
    });
    return zipBlob;
  } catch (err) {
    console.error(err);
    return null;
  }
}
