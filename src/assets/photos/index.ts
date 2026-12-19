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

/** 写真の枠（テンプレートと同じ名前）。bath1・bath2 は温泉・お風呂のページ（sitePages に 'onsen' がある宿）だけで使う */
type PhotoSet = {
  hero: string
  exterior: string
  welcome: string
  lounge: string
  room1: string
  room2: string
  meal1: string
  meal2: string
  food: string
  /** お食事のページの「お料理の例」の写真。省けば food。food が料理の写真でない宿は null にして写真を出さない */
  dish?: string | null
  spot1: string
  spot2: string
  bath1?: string
  bath2?: string
}

export const photos: PhotoSet = {
  /** トップの大きな写真（屋久島の苔むした森） */
  hero: forest,
  /** 外観（ハイビスカスの垣根のある木造平屋。アクセス・ご利用案内などのページの上・コンセプトの1枚目） */
  exterior: hero,
  /** コンセプトの2枚目・B案のトップ（夕食の一例。2026-12-16 に屋久島の森から替えた。トップの写真と同じにならないように） */
  welcome: dinner,
  /** 館内のページの上・トップの写真の2枚目・館内の1つ目（外観） */
  lounge: hero,
  /** 客室（6畳の和室） */
  room1: room,
  room2: room,
  /** お食事（夕食の一例） */
  meal1: dinner,
  /** お食事（地魚のお刺身） */
  meal2: sashimi,
  /** 土地の恵み（地魚のお刺身。コンセプトの3枚目） */
  food: sashimi,
  /** 星空（コンセプトの4枚目） */
  spot1: stars,
  /** 松峰大橋（周辺を楽しむのページの上・トップの写真の3枚目） */
  spot2: bridge,
}
