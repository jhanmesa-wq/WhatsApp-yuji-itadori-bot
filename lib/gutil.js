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

import db from './db.js'
import { sendCard, DEFAULT_TEXT } from './events.js'

const VAL = { on: true, enable: true, 1: true, off: false, disable: false, 0: false }

// .welcome on|off|test  /  .goodbye on|off|test  /  .antilink on|off
export async function toggle(ctx, key) {
  const a = ctx.args[0]?.toLowerCase()
  if ((key === 'welcome' || key === 'goodbye') && a === 'test') {
    await sendCard(ctx.sock, ctx.chat, { id: ctx.senderJid }, key === 'welcome', ctx.meta)
    return
  }
  const v = VAL[a]
  if (v === undefined) {
    const now = db.group(ctx.chat)[key] ? 'activado' : 'desactivado'
    return ctx.reply(`Estado *${key}*: ${now}\nUso: ${ctx.prefixes[0]}${ctx.command} on | off${key === 'antilink' ? '' : ' | test'}`)
  }
  db.group(ctx.chat)[key] = v
  db.save()
  return ctx.reply(`✅ *${key}* ${v ? 'diaktifkan' : 'dimatikan'}.`)
}

// .setwelcome <teks>  /  .setgoodbye <teks>   (placeholder: @user @group @count @desc)
export async function setText(ctx, kind) {
  const g = db.group(ctx.chat)
  const p = ctx.prefixes[0]
  if (!ctx.argText) {
    return ctx.reply(
      `✏️ *${kind === 'welcome' ? 'configurarbienvenida' : 'configurardespedida'}*\n\nUso: ${p}${kind === 'welcome' ? 'configurarbienvenida' : 'configurardespedida'} <texto>\nMarcadores: @user @group @count @desc\n` +
        `Restablecer: ${p}${kind === 'welcome' ? 'configurarbienvenida' : 'configurardespedida'} reset\nPrueba: ${p}${kind === 'welcome' ? 'bienvenida' : 'despedida'} test\n\nEstado: ${g[kind] ? 'activado' : 'desactivado'}\nTexto actual:\n${g[kind + 'Text'] || DEFAULT_TEXT[kind]}`
    )
  }
  const reset = /^(reset|default)$/i.test(ctx.argText)
  if (reset) delete g[kind + 'Text']
  else g[kind + 'Text'] = ctx.argText
  g[kind] = true
  db.save()
  return ctx.reply(`✅ Texto de *${kind === 'welcome' ? 'bienvenida' : 'despedida'}* ${reset ? 'restaurado al valor predeterminado' : 'guardado'} y función activada.\nPrueba: ${p}${kind === 'welcome' ? 'bienvenida' : 'despedida'} test`)
}
