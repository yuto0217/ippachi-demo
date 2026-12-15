/**
 * Worker の入口。/api/* だけがここに来る（それ以外は静的なページ）
 */
import { handleAdmin } from './admin.ts'
import { createBooking, getAvailability } from './booking.ts'
import { getImage, getNews, getPlans } from './content.ts'
import { scopedDb } from './db.ts'
import { json } from './http.ts'
import { ensureSchema } from './schema.ts'
import { recordVisit } from './visits.ts'

export default {
  async fetch(request, rawEnv, ctx) {
    // プレビューだけ、見本どうしで共有している D1 を使うため、テーブル名に接頭辞（vars の DB_PREFIX）を付けた DB に差し替える（worker/db.ts）。
    // 本番は DB_PREFIX がなく、この宿の D1 をそのまま使う
    const prefix = (rawEnv as Env & { DB_PREFIX?: string }).DB_PREFIX
    const env: Env = Object.assign(Object.create(rawEnv), { DB: scopedDb(rawEnv.DB, prefix) })
    const url = new URL(request.url)
    try {
      // 見本サイトが開かれたかの記録（営業用。worker/visits.ts）
      if (url.pathname === '/api/visit' && request.method === 'POST') return await recordVisit(request, rawEnv, ctx)

      await ensureSchema(env.DB)

      if (url.pathname.startsWith('/api/images/') && request.method === 'GET') {
        return await getImage(url.pathname.slice('/api/images/'.length), env)
      }
      if (url.pathname === '/api/availability' && request.method === 'GET') return await getAvailability(url, env)
      if (url.pathname === '/api/bookings' && request.method === 'POST') return await createBooking(request, env)
      if (url.pathname === '/api/plans' && request.method === 'GET') return await getPlans(env)
      if (url.pathname === '/api/news' && request.method === 'GET') return await getNews(url, env)
      if (url.pathname.startsWith('/api/admin/')) {
        return await handleAdmin(request, env, url.pathname.slice('/api/admin/'.length))
      }
      return json({ ok: false, error: 'not_found' }, 404)
    } catch (err) {
      console.error('api error:', err)
      return json({ ok: false, error: 'server_error' }, 500)
    }
  },
} satisfies ExportedHandler<Env>
