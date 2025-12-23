declare const __VERSION__: string;
declare const __HOMEPAGE__: string;
declare const __NAME__: string;
declare interface Position {
  left: number
  top: number
}
declare interface Emoji {
  img: string
  name: string
}
declare interface PostMedia {
  url: string[]
  post: {
    title: string
    createTime: number
    stats: {
      click: number
      comment: number
      favor: number
    }
  }
  author: {
    name: string
    authorId: string
    avatar: string
  }
  share: string
  isVideo: boolean
}
interface BackgroundBridgeDetail {
  type: string
  data?: any
}
