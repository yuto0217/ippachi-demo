/**
 * 宿の写真。本物の写真が届くまでの見本として、AI（Figma の画像生成）で作ったイメージ写真を使っている。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * 写真を足すときは、ここに追加してから各ページで使う
 */
import bridge from './bridge.webp'
import dinner from './dinner.webp'
import forest from './forest.webp'
import hero from './hero.webp'
import room from './room.webp'
import sashimi from './sashimi.webp'
import stars from './stars.webp'

export const photos = {
  /** 外観（ハイビスカスの垣根のある木造平屋） */
  hero,
  /** 屋久島の苔むした森 */
  forest,
  /** 夕食の一例（和室でのお膳） */
  dinner,
  /** 地魚のお刺身 */
  sashimi,
  /** 6畳の和室 */
  room,
  /** 星空 */
  stars,
  /** 渓谷に架かる高い橋と、その先の集落と海（松峰大橋のイメージ。2026年12月13日に Figma で生成） */
  bridge,
}
