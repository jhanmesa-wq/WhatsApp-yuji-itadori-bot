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

// ⚙️ CONFIG - ʏᴜᴊɪ ɪᴛᴀᴅᴏʀɪ
// Modifica esta configuración según tus necesidades.

export default {
  botName: 'ʏᴜᴊɪ ɪᴛᴀᴅᴏʀɪ',
  sessionName: 'session',

  // El inicio de sesión se realiza únicamente mediante código de vinculación.
  // Escribe aquí el número del bot (ejemplo: '519xxxxxxxx'). Si lo dejas vacío, se solicitará en la consola.
  pairingNumber: '',

  // Propietario del bot (reemplaza el número por el tuyo).
  owner: [{ number: '6283857053843', name: 'Owner' }],

  prefix: ['.', '!', '#', '/'],
  mode: 'public', // 'public' | 'self'

  // Multimedia del menú. Si termina en .mp4, se enviará como video con reproducción GIF.
  menuMedia: 'https://u.pone.rs/qkuvwaeq.jpg',
  menuAudio: 'https://u.pone.rs/ezptfxxo.mp3',
  sendMenuAudio: true,

  // Apariencia
  useButtons: true, // El menú utiliza botones interactivos
  airich: false, // Añade el formato AI rich a las respuestas de texto (opcional).
  // Modo de botones: 'text' (más compatible) | 'relay' | 'lib' | 'legacy' | 'auto'.
  // Prueba los botones con .buttontest y selecciona el modo con .setbutton relay|lib|legacy.
  buttonMode: 'text',
  adReply: true, // Miniatura grande (externalAdReply)
  fakeChat: 'verif', // 'kontak' | 'troli' | 'verif' | 'none'

  channel: {
    name: 'ʏᴜᴊɪ ɪᴛᴀᴅᴏʀɪ',
    url: 'https://whatsapp.com/channel/0029Vb8VtwW3wtbAWrhIo01Z'
  },

  // Tarjetas de bienvenida y despedida (personaje en PNG transparente).
  characterWelcome: './assets/yuji-welcome.png',
  characterGoodbye: './assets/yuji-goodbye.png',

  // Reacción automática con sticker de Yuji al detectar palabras clave o usar .yuji.
  reaction: true,
  reactionSticker: './assets/yuji-react.webp',
  reactionTriggers: ['yuji', 'itadori', 'makasih', 'mantap', 'semangat'],
  reactionCooldown: 60, // segundos por chat

  // Panel Pterodactyl
  cpanel: {
    domain: '', // https://panel.domainkamu.com
    apikey: '', // PTLA (application api key)
    capikey: '', // PTLC (client api key)
    nest: 5,
    egg: 15,
    location: 1,
    // Números de revendedores autorizados para crear paneles (además del propietario).
    resellers: []
  },

  messages: {
    wait: '⏳ Espera un momento...',
    owner: '❌ Esta función es exclusiva para el *propietario*.',
    group: '❌ Esta función solo se puede usar en *grupos*.',
    private: '❌ Esta función solo se puede usar en *Chat privado*.',
    admin: '❌ Esta función es exclusiva para los *administradores del grupo*.',
    botAdmin: '❌ Primero, haz administrador al bot.'
  }
}
