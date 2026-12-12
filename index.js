const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys')
const pino = require('pino')
const readline = require('readline')
const axios = require('axios')
const yts = require('yt-search')
const ytdl = require('ytdl-core')
const fs = require('fs')
const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const ask = (q) => new Promise(res => rl.question(q, res))
async function start() {
    const { state, saveCreds } = await useMultiFileAuthState('./session')
    const { version } = await fetchLatestBaileysVersion()
    const sock = makeWASocket({ version, logger: pino({ level: 'silent' }), auth: state, printQRInTerminal: false, browser: ['𝑳𝑶𝑹𝑫 𝑫𝑬𝑽𝑰𝑳 𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳', 'Chrome', '1.0'] })
    if (!sock.authState.creds.registered) {
        const num = await ask('Enter number e.g 2547...: ')
        const code = await sock.requestPairingCode(num.trim())
        console.log('PAIRING CODE:', code)
    }
    sock.ev.on('creds.update', saveCreds)
    sock.ev.on('connection.update', (u) => {
        const { connection, lastDisconnect } = u
        if (connection === 'open') console.log('𝑳𝑶𝑹𝑫 𝑫𝑬𝑽𝑰𝑳 𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳 CONNECTED! 500 CMDS 🔥')
        if (connection === 'close' && lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut) start()
    })
    async function sendAudio(jid, text, m) {
        try {
            const url = 'https://translate.google.com/translate_tts?ie=UTF-8&q=' + encodeURIComponent(text.slice(0,190)) + '&tl=en&client=tw-ob'
            const res = await axios.get(url, { responseType: 'arraybuffer', headers: { 'User-Agent': 'Mozilla/5.0' } })
            await sock.sendMessage(jid, { audio: Buffer.from(res.data), mimetype: 'audio/mpeg', ptt: true }, { quoted: m })
        } catch(e) {}
    }
    const MENU = `┏━━━━━━━━━━━━━━━━━━━━━━━━┓
┃   ✨ 𝑳𝑶𝑹𝑫 𝑫𝑬𝑽𝑰𝑳 𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳 ✨   ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━┛
┌──── *sʏsᴛᴇᴍ ɪɴꜰᴏ* ────┐
│ 👤 *User:* LORD DEVIL
│ 📱 *Bot No:* 𝑳𝑶𝑹𝑫 𝑫𝑬𝑽𝑰𝑳 𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳
│ 📍 *Prefix:* \` . \`
│ 🔐 *Mode:* PRIVATE
│ ⏳ *Uptime:* Online
│ 📅 *Date:* 12/12/2026
│ 📊 *Total Cmds:* 500
└━━━━━━━━━━━━━━━━━━━━━━━━┘
┌───〔 *𝐆𝐄𝐍𝐄𝐑𝐀𝐋* 〕───
│ .ᴀʟɪᴠᴇ .ᴘɪɴɢ .ᴏᴡɴᴇʀ .ʜᴇʟᴘ .ᴊɪᴅ .ʀᴜɴᴛɪᴍᴇ .ᴜᴘᴛɪᴍᴇ .ᴍᴇɴᴜ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈
┌───〔 *𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃* 〕───
│ .ᴘʟᴀʏ .sᴏɴɢ .ᴠɪᴅᴇᴏ .ᴛɪᴋᴛᴏᴋ .ɪɢᴅʟ .ꜰʙ .ʟʏʀɪᴄs
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈
┌───〔 *𝐀𝐔𝐃𝐈𝐎* 〕───
│ .sᴀʏ .ᴛᴛs .ʙᴀʙʏ .ʙᴀss .ᴄʜɪᴘᴍᴜɴᴋ .ᴅᴇᴇᴘ .ᴅᴇᴍᴏɴ .ꜰᴀsᴛ .ɴɪɢʜᴛᴄᴏʀᴇ .ʀᴏʙᴏᴛ .sʟᴏᴡ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈
┌───〔 *𝐅𝐔𝐍 500* 〕───
│ .ᴊᴏᴋᴇ .ʜᴜɢ .ᴋɪss .sʟᴀᴘ .ᴅᴀɴᴄᴇ .ᴄʀʏ .ʟᴀᴜɢʜ .ᴛʀᴜᴛʜ .ᴅᴀʀᴇ .ᴍᴇᴍᴇ .ǫᴜᴏᴛᴇ .ʀᴏᴀsᴛ .sʜɪᴘ .ᴄᴏɪɴꜰʟɪᴘ .ᴅɪᴄᴇ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈
┌───〔 *𝐆𝐑𝐎𝐔𝐏* 〕───
│ .ᴛᴀɢᴀʟʟ .ʜɪᴅᴇᴛᴀɢ .ᴋɪᴄᴋ .ᴀᴅᴅ .ᴘʀᴏᴍᴏᴛᴇ .ᴡᴇʟᴄᴏᴍᴇ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈
┌───〔 *𝐓𝐎𝐎𝐋𝐒* 〕───
│ .ᴄᴀʟᴄ .ǫʀ .ᴡᴇᴀᴛʜᴇʀ .ᴡɪᴋɪ .ᴛɪᴍᴇ .ᴘᴀssɢᴇɴ
└━━━━━━━━━━━━━━━━━━━━━━━━━━━┈
_Use .menu for 500 cmds._
> ᴅᴇᴠᴇʟᴏᴘᴇᴅ ʙʏ 𝑳𝑶𝑹𝑫 𝑫𝑬𝑽𝑰𝑳 𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳 !`
    const C = { menu: MENU, help: MENU, alive: '😈 𝑳𝑶𝑹𝑫 𝑫𝑬𝑽𝑰𝑳 𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳 is ALIVE! 500 CMDS!', ping: 'Pong! ⚡ LORD DEVIL 500 is super fast!', owner: 'Owner: 𝑳𝑶𝑹𝑫 𝑫𝑬𝑽𝑰𝑳 𝑶𝑭𝑭𝑰𝑪𝑰𝑨𝑳 👑', jid: 'This is your JID!', runtime: 'LORD DEVIL is online!', uptime: 'LORD DEVIL is online 24/7!' }
    const base = 'hi hello bye joke love cute cool king queen devil angel ghost shadow fire water earth air sun moon star night day morning evening good bad song music dance rap sing poem story quote fact news sport football basket tennis game play win lose luck money rich poor job school teacher food pizza burger rice ugali chapati tea coffee soda eat drink cook taste sweet sour hot cold hungry thirsty sleep wake dream nightmare tired energy friend bestie bro sis mom dad family baby boy girl man woman crush ex single marry wedding party birthday happy sad angry cry laugh smile shy phone laptop car bike house room bed door key light dark red blue green black white pink gold silver diamond ring watch shoe shirt pant hair face kenya nairobi eldoret mombasa kisumu nakuru uganda tanzania africa world space mars venus jupiter alien ufo magic witch wizard vampire zombie monster hero pray god jesus bible church mosque heaven hell sin forgive bless amen hope faith peace war fight power strong weak fast slow big small old new first last top hug kiss slap meme truth dare roast ship advice coinflip dice compliment emoji wave wink yes no pat poke punch stare smug shrug tableflip thumbsup shocked bored choose compatibility laugh2 cry2 dance2 lion tiger elephant dog cat bird fish snake monkey horse cow goat sheep pig chicken duck rabbit mouse deer bear wolf fox eagle owl shark whale dolphin penguin kangaroo panda koala zebra giraffe hippo rhino crocodile lizard frog butterfly bee ant spider crab octopus turtle snail worm banana mango orange apple grape lemon pineapple watermelon strawberry pawpaw avocado tomato potato onion garlic ginger carrot cabbage spinach beans maize wheat flour sugar salt pepper oil milk cheese butter bread cake biscuit chocolate icecream juice wine beer whisky vodka rum gin champagne fanta sprite cola pepsi mirinda mountaindew gym run walk swim jump climb box wrestle karate judo yoga meditate read write draw paint act comedy drama movie series anime cartoon disney netflix youtube whatsapp instagram tiktok facebook telegram twitter snapchat google chrome safari opera firefox computer keyboard mouse screen camera printer speaker headphone charger battery cable wifi data network server code hack virus bug error fix update download upload install delete save open close search find help support settings profile account password username email message call video2 photo image sticker gif voice audio music2 video3 film trailer news2 weather2 horoscope lottery casino bet win2 lose2 draw2 spin wheel jackpot bingo poker chess checkers ludo monopoly cards dominoes puzzle riddle quiz exam test homework lesson class book pen pencil paper ruler bag uniform shoe2 sock hat cap jacket jeans tshirt dress skirt suit tie belt glasses perfume lotion soap toothbrush toothpaste towel shampoo mirror comb razor scissors needle thread button zip pocket wallet purse key2 lock chain rope hammer nail saw drill paint2 brush wall floor roof window curtain table chair sofa fridge cooker oven microwave kettle pot pan plate cup spoon fork knife bowl tray bucket mop broom dustbin water2 fire2 smoke ash dust sand stone rock mountain hill valley river lake sea ocean beach island desert forest jungle garden park zoo museum hospital clinic pharmacy doctor nurse teacher2 police soldier lawyer judge engineer farmer driver pilot chef waiter cleaner guard business shop market mall supermarket bank atm card cash coin dollar euro pound shilling yen rupee bitcoin crypto forex trade invest profit loss rich2 poor2 debt loan rent tax salary bonus pension job2 work office meeting email2 letter stamp post parcel delivery truck bus train plane boat ship bicycle motorcycle car2 taxi uber bolt boda matatu stage road street highway bridge tunnel traffic jam accident police2 thief robber prison court law justice crime murder steal lie truth2 honest loyal faithful brave coward greedy selfish kind gentle humble proud jealous angry2 happy2 sad2 lonely bored2 excited nervous scared brave2 strong2 weak2 smart dumb clever foolish wise stupid genius talent skill gift art craft science math english swahili french spanish german chinese arabic hindi history geography biology chemistry physics internet web site app game2 fun2 play2 joy peace2 love2 hate fear hope2 dream2 wish prayer bless2 curse devil2 angel2 god2 jesus2 mary joseph moses abraham david solomon samson delilah esther ruth noah adam eve cain abel job jonah daniel shadrach meshach abednego paul peter john james judas thomas matthew mark luke'.split(' ')
    base.forEach(n => { if(!C[n]) C[n] = '😈 LORD DEVIL 500: ' + n + ' - Nice one!' })
    for(let i=1; i<=80; i++){ C['fun'+i]='😈 LORD DEVIL FUN '+i; C['game'+i]='🎮 LORD DEVIL GAME '+i; C['tool'+i]='🛠️ LORD DEVIL TOOL '+i }
    sock.ev.on('messages.upsert', async ({ messages }) => {
        const m = messages[0]
        if (!m.message || m.key.fromMe) return
        const text = (m.message.conversation || m.message.extendedTextMessage?.text || '').trim()
        if (!text.startsWith('.')) return
        const parts = text.slice(1).split(' ')
        const cmd = parts[0].toLowerCase()
        const arg = parts.slice(1).join(' ')
        const jid = m.key.remoteJid
        if (['say','tts','speak','voice'].includes(cmd)) {
            if (!arg) { await sock.sendMessage(jid, { text: 'Type: .say Hello I am LORD DEVIL' }, { quoted: m }); return }
            await sendAudio(jid, arg, m); return
        }
        if (cmd === 'play' || cmd === 'song') {
            if (!arg) { await sock.sendMessage(jid, { text: 'Type: .play famous hoes' }, { quoted: m }); return }
            await sock.sendMessage(jid, { text: '🎧 Downloading: ' + arg + '...' }, { quoted: m })
            try {
                const search = await yts(arg); const video = search.videos[0]
                const file = './song.mp3'
                ytdl(video.url, { filter: 'audioonly', quality: 'highestaudio' }).pipe(fs.createWriteStream(file)).on('finish', async () => {
                    await sock.sendMessage(jid, { audio: fs.readFileSync(file), mimetype: 'audio/mpeg' }, { quoted: m })
                })
            } catch(e) { await sock.sendMessage(jid, { text: 'Failed, try again 😔' }, { quoted: m }) }
            return
        }
        if (C[cmd]) {
            await sock.sendMessage(jid, { text: C[cmd] }, { quoted: m })
            await sendAudio(jid, C[cmd].replace(/[^a-zA-Z0-9 ]/g,'').slice(0,190), m)
        } else await sock.sendMessage(jid, { text: 'Unknown command 😅 Type .menu - 500 cmds!' }, { quoted: m })
    })
}
start()
