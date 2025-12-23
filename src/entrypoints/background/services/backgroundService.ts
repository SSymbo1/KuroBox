export interface BackgroundService {
  saveEmojiLocal: (emojiApi: string) => Promise<void>
  savePostsLocal: (postsApi: string) => Promise<void>
  emojiPackageDownload: () => Promise<void>
  postMediaPackageDownload: () => Promise<void>
}
