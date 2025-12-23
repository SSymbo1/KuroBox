/**
 * 从指定API URL提取heybox表情包图片链接
 * @param apiUrl - 表情包API的URL地址
 * @returns Promise<Emoji[]> - 返回包含所有表情包图片链接的数组，如果发生错误则返回空数组
 * @throws {Error} - 当网络请求失败或数据解析错误时抛出异常
 */
export async function heyboxEmojiExtract(apiUrl: string): Promise<Emoji[]> {
  const emojis: Emoji[] = [];
  try {
    const res = await fetch(apiUrl);
    const data = await res.json();
    data?.result?.emoji_groups.forEach((group: any) => {
      group?.emojis?.forEach((emoji: any) => {
        emojis.push({
          img: emoji?.img,
          name: emoji?.code,
        });
      });
    });
    return emojis;
  } catch (err) {
    console.error(err);
    return emojis;
  }
}
/**
 * 从heybox帖子API中提取媒体信息
 * @param apiUrl heybox帖子的API链接地址
 * @returns Promise<PostMedia>
 *          返回包含帖子媒体信息的对象，包括：
 *          - url: 媒体URL数组（图片或视频）
 *          - postName: 帖子标题
 *          - author: 作者用户名
 *          - share: 分享链接
 *          - isVideo: 是否为视频内容的布尔值
 * @throws {Error} - 当网络请求失败或数据解析错误时抛出异常
 */
export async function heyboxPostMediaExtract(apiUrl: string): Promise<PostMedia> {
  const medias: PostMedia = {
    url: [],
    post: {
      title: '',
      createTime: 0,
      stats: {
        click: 0,
        comment: 0,
        favor: 0,
      },
    },
    author: { name: '', authorId: '', avatar: '' },
    share: '',
    isVideo: false,
  };
  try {
    const res = await fetch(apiUrl);
    const data = await res.json();
    const link = data?.result?.link ?? {};
    const user = link.user ?? {};
    const isVideo = link.has_video !== 0;
    const mediaUrls = isVideo
      ? [link.video_thumb, link.video_url].filter(Boolean)
      : JSON.parse(link.text || '[]')
        .filter((item: { url?: string }) => item?.url)
        .map((item: { url?: string }) => item.url);
    return {
      url: mediaUrls,
      isVideo,
      post: {
        title: link.title || link.description || '',
        createTime: link.create_at || 0,
        stats: {
          click: link.click || 0,
          comment: link.comment_num || 0,
          favor: link.favour_count || 0,
        },
      },
      author: {
        name: user.username || '',
        authorId: user.userid || '',
        avatar: user.avatar || '',
      },
      share: link.share_url || '',
    };
  } catch (err) {
    console.error(err);
    return medias;
  }
}
/**
 * 将Blob对象转换为Data URL字符串
 * @param {Blob} blob - 要转换的Blob对象
 * @returns {Promise<string>} 返回一个Promise，解析为Data URL字符串
 */
export function blobToDataURL(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
