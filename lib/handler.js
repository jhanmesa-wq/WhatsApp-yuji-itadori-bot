/**
 * ⟡━━━━━━━━━━━━━━━━━━⟡
 *      ᴅᴇᴠᴇʟᴏᴘᴇʀ ɪɴғᴏ
 * ⟡━━━━━━━━━━━━━━━━━━⟡
 * ✧ ᴄᴏᴅᴇᴅ ʙʏ  : ᴅʜᴀɴʏʏ
 * ✧ ᴘʀᴏᴊᴇᴄᴛ   : ᴇʟʟᴀ-ᴍᴅ
 * ✧ ᴄʀᴇᴅɪᴛ    : ᴅʜᴀɴʏʏ-ɪɴғɪɴɪᴛʏ
 * ✧ sᴀʟᴜʀᴀɴ   : https://whatsapp.com/channel/0029Vb8VtwW3wtbAWrhIo01Z
 * ⟡━━━━━━━━━━━━━━━━━━⟡
 * ⚠️ JANGAN HAPUS CREDIT INI & DILARANG DIPERJUALBELIKAN
 */

import config from '../config.js'
import db from './db.js'
import { commands, plugins } from './loader.js'
import {
  unwrap, getBody, num, runtime, fakeQuoted, adContext, sendButtons, sendMedia, fetchBuffer, sleep, sc, airichNodes
} from './helpers.js'
import { jidNormalizedUser } from './baileys.js'
import ui from './ui.js'
import { isDeveloper, greetDeveloper, coreCommand } from './.core/guard.js'

const gcache = new Map()
export async function getMeta(sock, jid) {
  const c = gcache.get(jid)
  if (c && Date.now() - c.t < 60000) return c.v
  const v = await sock.groupMetadata(jid)
  gcache.set(jid, { v, t: Date.now() })
  return v
}
export const invalidateMeta = (jid) => gcache.delete(jid)

const pn = (...list) => list.filter(Boolean).find((j) => String(j).endsWith('@s.whatsapp.net'))
const partIds = (p) => [p?.id, p?.lid, p?.phoneNumber, p?.jid].filter(Boolean).map(num)

export async function handleUpsert(sock, upsert) {
  if (upsert.type !== 'notify') return
  for (const raw of upsert.messages) {
    try {
      await handleOne(sock, raw)
    } catch (e) {
      console.error('[HANDLER]', e)
    }
  }
}

async function handleOne(sock, raw) {
  if (!raw.message || raw.key.remoteJid =t.tyt.tyt.tyt.tyt.tyt.tyt.tyt.tyt.tyt.tyt.tyt.tyt.tyt.tyt.tyt.