import html2canvas from 'html2canvas';
import QRCodeStyling from 'qr-code-styling';
import title from '@/assets/image/title.png';

/**
 * 生成带有随机表情的分享二维码图片
 * @param {string} shareLink - 要生成二维码的分享链接
 * @returns {Promise<string>} 返回一个Promise，解析为base64格式的SVG图片数据
 * @throws {Error} 当读取文件失败时抛出错误
 */
export async function generateShareQRCode(shareLink: string): Promise<string> {
  let qrCodeEmoji = title;
  const emojiData: Emoji[] | null = await storage.getItem('local:emoji');
  if (emojiData) {
    const randomIndex = Math.floor(Math.random() * emojiData.length);
    qrCodeEmoji = emojiData[randomIndex].img;
  }
  const shareQrCode = new QRCodeStyling({
    data: shareLink,
    image: qrCodeEmoji,
    width: 200,
    height: 200,
    type: 'svg',
    dotsOptions: {
      type: 'rounded',
      color: '#000000',
    },
    backgroundOptions: {
      color: '#ffffff',
    },
    imageOptions: {
      crossOrigin: 'anonymous',
      margin: 8,
      imageSize: 0.45,
      hideBackgroundDots: true,
    },
  });
  const blob = await shareQrCode.getRawData('svg') as Blob;
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
/**
 * 将指定HTML元素转换为图片并写入剪贴板
 * @param {HTMLElement} htmlArea - 需要转换为图片并写入剪贴板的HTML元素
 * @returns {Promise<void>} - 异步操作，不返回值
 * @throws {Error} - 当canvas转换为blob失败时会抛出错误
 *
 * 该函数执行以下步骤：
 * 1. 使用html2canvas将HTML元素转换为高分辨率图片
 * 2. 将canvas转换为blob对象
 * 3. 创建ClipboardItem并写入系统剪贴板
 */
export async function writeToClipboard(htmlArea: HTMLElement): Promise<void> {
  try {
    const canvas = await html2canvas(htmlArea, {
      backgroundColor: null,
      scale: 2,
      useCORS: true,
      logging: false,
    });
    const blob: Blob | null = await new Promise((resolve) => {
      canvas.toBlob(blob => resolve(blob), 'image/png', 0.95);
    });
    if (!blob) {
      throw new Error('Failed to convert canvas to blob');
    }
    const clipboardItem = new ClipboardItem({
      'image/png': blob,
    });
    await navigator.clipboard.write([clipboardItem]);
  } catch (err) {
    console.error('write to clipboard failed:', err);
  }
}
