const DISCORD_CONFIG = {
    inviteUrl: "https://discord.com/channels/1042663958114480158", // Auto-updated from widget.json instant_invite if enabled
    serverId: "1042663958114480158",
    widgetJsonUrl: "https://discord.com/api/guilds/1042663958114480158/widget.json"
};

const SUPABASE_URL = "https://qksoyhkdbnoretreblyc.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_5IYw17Qwsau6nYnRoGVWFA_GLMHWn7A";
const GOOGLE_SHEET_CSV = "https://docs.google.com/spreadsheets/d/1yIp6ArxaQ-gGDVdY6EiR1RDuKzx_Np4i422sX0emmr0/gviz/tq?tqx=out:csv";

let webSbClient = null;
let webUser = null;
let webClubMode = 'signin';
let webCards = [];
let webDbLimit = 30;

const LEGEND_SPOTLIGHTS = {
    bass: {
        realm: "TECH • YELLOW AFFINITY",
        name: "Bass, Protector of the Frontier",
        lore: "Inspired by legendary lawman Bass Reeves, Bass patrols time-lost frontiers with chronotech firepower and Sealed tokens—laying down the law of Justice wherever he is needed.",
        webp: "Assets/Characters/Yellow_Bass_main.webp",
        png: "Assets/Characters/Yellow_Bass_main.png"
    },
    ramses: {
        realm: "MAGIC • RED AFFINITY",
        name: "Ramses, Leader of the New World",
        lore: "Ruler of the sun-forged empire of Thebes and one of the elemental bosses of Chronicles. Wielding the King Staff, Ramses commands ancient arcane power to bend rival units to his will.",
        webp: "Assets/Characters/Red_ramses_main.webp",
        png: "Assets/Characters/Red_ramses_main.png"
    },
    jackson: {
        realm: "TECH • WHITE AFFINITY",
        name: "Jackson, Scientist in Training",
        lore: "An applied physicist who built the experimental Proto-CDM in the near-present. Hurled through a dimensional rift when his test surged, Jackson is recruited by the D-Rangers to defend the Primary Timeline.",
        webp: "Assets/Characters/White_jackson_main.webp",
        png: "Assets/Characters/White_jackson_main.png"
    },
    g0st: {
        realm: "TECH • WHITE AFFINITY",
        name: "G0st, Simulated Tech Partner",
        lore: "The sentient holographic AI partner of the D-Rangers. G0st serves as the tactical drill instructor in the Digital Simulator and evolves into the final boss (Gh0st Singularity) in Chronicles: Story Mode.",
        webp: "Assets/Support_Assets/Gh0st_Full.webp",
        png: "Assets/Support_Assets/Gh0st_Full.png"
    },
    raya: {
        realm: "TECH • WHITE AFFINITY",
        name: "Raya, Fearless Protector",
        lore: "Frontline commander of the Vanguard Ascension's D-Rangers. Dropping into collapsing timelines with her Levitate jacket, Raya shields allies and mentors Jackson through the Multiverse.",
        webp: "Card_Images/FIT-062.webp",
        png: "Card_Images/FIT-062.png"
    },
    marie: {
        realm: "MAGIC • PURPLE AFFINITY",
        name: "Marie, Misunderstood Witch",
        lore: "Inspired by Marie Laveau. Once mocked as an outcast, she turned whispered secrets into leverage and mastered summoning fallen Legends from The Unknown to claim her crown as Future Queen.",
        webp: "Card_Images/FIT-056.webp",
        png: "Card_Images/FIT-056.png"
    },
    zulu: {
        realm: "TECH • GREEN AFFINITY",
        name: "Zulu, the Warrior King",
        lore: "Inspired by Shaka Zulu. Bringing his kingdom into the future to solidify their past, Zulu fuses ancestral spear mastery with chronotech energy grids to crush opposing Barriers.",
        webp: "Card_Images/FIT-069.webp",
        png: "Card_Images/FIT-069.png"
    },
    alice: {
        realm: "FANTASY • FRACTURED WONDERLAND",
        name: "Alice, Fractured Across Realities",
        lore: "A 15-year-old from a 1990s timeline who chased the Black Rabbit into the Multiverse. As her reality shattered, Alice fractured across six colored facets—each fighting to guide her back.",
        webp: "Card_Images/FIT-031.webp",
        png: "Card_Images/FIT-031.png"
    },
    atlas: {
        realm: "CELESTIAL • FANTASY • WHITE",
        name: "Atlas, the Inventive Creator",
        lore: "An immortal cosmic chronicler existing outside time who observed the Nexus Timeline for eons before introducing 'what-if' alterations that fractured reality—testing whether humanity deserves to steward the Multiverse.",
        webp: "Card_Images/FIT-086.webp",
        png: "Assets/Regular_Card_Back.png"
    }
};

function selectSpotlightLegend(key, btn) {
    const data = LEGEND_SPOTLIGHTS[key];
    if (!data) return;
    document.querySelectorAll('.legend-pill').forEach(p => p.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const img = document.getElementById('spotlight-img');
    if (img) {
        img.src = data.webp;
        img.onerror = () => { img.onerror = null; img.src = data.png; };
    }
    const r = document.getElementById('spotlight-realm');
    const n = document.getElementById('spotlight-name');
    const l = document.getElementById('spotlight-lore');
    if (r) r.innerText = data.realm;
    if (n) n.innerText = data.name;
    if (l) l.innerText = data.lore;
}

const SOCIAL_UPDATES = [
    {
        platform: 'Instagram • @universe_of_legends',
        title: 'New Card Reveals & Set Artwork',
        desc: 'Follow @universe_of_legends for daily card spotlights, foil previews, and Fractures in Time behind-the-scenes art.',
        img: 'Assets/Characters/Yellow_Bass_main.webp',
        url: 'https://www.instagram.com/universe_of_legends?bqrl=eGhzODIwbmozOG1y',
        cta: 'View on Instagram →'
    },
    {
        platform: 'YouTube • Official Animatic',
        title: 'Avaloy Studios Completed Animatic',
        desc: 'Watch the full 2:25 animated showcase bringing the D-Rangers, Bass, Ramses, and the Multiverse clash to life.',
        img: 'Assets/Characters/Red_ramses_main.webp',
        url: 'https://youtu.be/-nsSai2rYNY?is=fDCl9y4LNltJkZ1c',
        cta: 'Watch on YouTube →'
    },
    {
        platform: 'Discord • Official Server',
        title: 'Join the D-Ranger Discord',
        desc: 'Find live PvP opponents, share decklists, get rulings help, and chat directly with the Universe of Legends community.',
        img: 'Assets/Support_Assets/Gh0st_Full.webp',
        url: DISCORD_CONFIG.inviteUrl,
        cta: 'Join Discord →'
    },
    {
        platform: 'D-Ranger Community',
        title: 'Share Your Universe Builds',
        desc: 'Tag @universe_of_legends on Instagram or publish your deck directly in the Multiverse Explorer to get featured.',
        img: 'Assets/Characters/White_jackson_main.webp',
        url: 'UofL_v5.html?view=explorer',
        cta: 'Open Multiverse Explorer →'
    }
];

function renderSocialUpdates() {
    const grid = document.getElementById('web-social-grid');
    if (!grid) return;
    grid.innerHTML = SOCIAL_UPDATES.map(item => `
        <article class="news-card">
            <div class="news-thumb"><img src="${item.img}" alt="${item.title}" style="object-position:center 20%;"></div>
            <div class="news-body">
                <span class="news-tag" style="color:#f472b6;">${item.platform}</span>
                <h3 class="news-title">${item.title}</h3>
                <p class="news-desc">${item.desc}</p>
                <a href="${item.url}" ${item.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn btn-cyan" style="align-self:flex-start; padding:5px 12px; font-size:12px;">${item.cta}</a>
            </div>
        </article>
    `).join('');
}

function parseCsvLine(line) {
    const out = [];
    let cur = '', inQ = false;
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') { inQ = !inQ; }
        else if (ch === ',' && !inQ) { out.push(cur.trim()); cur = ''; }
        else { cur += ch; }
    }
    out.push(cur.trim());
    return out;
}

async function loadWebsiteCardDatabase() {
    if (!document.getElementById('web-db-grid')) return;

    // 1. Load verified card_catalog.json first so 100% of Card_Images/*.webp URLs resolve accurately!
    try {
        const resp = await fetch('card_catalog.json');
        if (resp.ok) {
            const list = await resp.json();
            if (Array.isArray(list) && list.length > 0) {
                webCards = list.map(c => ({ ...c, def: c.hp || c.def || '-' }));
            }
        }
    } catch (e) {}

    // 2. Overlay live text/stat updates from Google Sheet CSV without overwriting valid Card_Images/*.webp paths
    try {
        const resp = await fetch(GOOGLE_SHEET_CSV);
        if (resp.ok) {
            const text = await resp.text();
            const lines = text.split(/\r?\n/).filter(Boolean);
            if (lines.length > 1) {
                const headers = parseCsvLine(lines[0]).map(h => h.toLowerCase());
                const idx = (names) => headers.findIndex(h => names.some(n => h.includes(n)));
                const codeIdx = idx(['card code', 'code']);
                const nIdx = idx(['card name', 'name']);
                const tIdx = idx(['card type', 'type']);
                const cIdx = idx(['card color', 'color']);
                const costIdx = idx(['energy cost', 'cost']);
                const atkIdx = idx(['atk']);
                const defIdx = idx(['def', 'hp']);
                const txtIdx = idx(['text', 'abilities']);

                for (let i = 1; i < lines.length; i++) {
                    const row = parseCsvLine(lines[i]);
                    const name = row[nIdx];
                    if (!name) continue;
                    const codeVal = codeIdx !== -1 ? (row[codeIdx] || '').trim() : '';
                    const existing = webCards.find(c => (codeVal && (c.code === codeVal || c.id === codeVal)) || c.name.toLowerCase() === name.toLowerCase());
                    if (existing) {
                        if (codeVal) { existing.code = codeVal; existing.id = codeVal; }
                        if (tIdx !== -1 && row[tIdx]) existing.type = row[tIdx];
                        if (cIdx !== -1 && row[cIdx]) existing.color = row[cIdx];
                        if (costIdx !== -1 && row[costIdx]) existing.cost = row[costIdx];
                        if (atkIdx !== -1 && row[atkIdx]) existing.atk = row[atkIdx];
                        if (defIdx !== -1 && row[defIdx]) existing.def = row[defIdx];
                        if (txtIdx !== -1 && row[txtIdx]) existing.text = row[txtIdx];
                    }
                }
            }
        }
    } catch (e) {}

    renderWebsiteCardDb();
}

function handleWebCardImgError(img) {
    if (!img) return;
    const src = img.getAttribute('src') || img.src || '';
    const step = parseInt(img.dataset.webFallbackStep || '0', 10);
    const candidates = [];
    if (src.includes('.webp')) candidates.push(src.replace('.webp', '.png'));
    else if (src.includes('.png')) candidates.push(src.replace('.png', '.webp'));

    const m = src.match(/FIT-\d+(?:-\d+)?/i);
    if (m && typeof webCardCatalog !== 'undefined' && Array.isArray(webCardCatalog)) {
        const card = webCardCatalog.find(c => String(c.id || '').toUpperCase() === m[0].toUpperCase());
        if (card && card.legacyId) {
            candidates.push(`Card_Images/${card.legacyId}.webp`);
            candidates.push(`Card_Images/${card.legacyId}.png`);
            if (/_\d+_\d+$/.test(card.legacyId)) {
                const base = card.legacyId.replace(/_\d+$/, '');
                candidates.push(`Card_Images/${base}.webp`);
                candidates.push(`Card_Images/${base}.png`);
            }
        }
    }
    const unique = [];
    candidates.forEach(u => { if (u && !unique.includes(u) && !src.endsWith(u)) unique.push(u); });
    if (step < unique.length) {
        img.dataset.webFallbackStep = String(step + 1);
        img.src = unique[step];
        return;
    }
    img.onerror = null;
    img.src = 'Assets/Regular_Card_Back.webp';
}

function renderWebsiteCardDb() {
    const grid = document.getElementById('web-db-grid');
    const moreBtn = document.getElementById('web-db-more-btn');
    if (!grid) return;
    const q = (document.getElementById('web-db-search')?.value || '').toLowerCase().trim();
    const tF = document.getElementById('web-db-type')?.value || 'all';
    const cF = document.getElementById('web-db-color')?.value || 'all';

    const filtered = webCards.filter(c => {
        if (tF !== 'all' && !(c.type || '').toLowerCase().includes(tF.toLowerCase())) return false;
        if (cF !== 'all' && (c.color || '').toLowerCase() !== cF.toLowerCase()) return false;
        if (q && !`${c.code || c.id || ''} ${c.name} ${c.type} ${c.color} ${c.text}`.toLowerCase().includes(q)) return false;
        return true;
    });

    grid.innerHTML = '';
    if (filtered.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:30px; color:var(--text-muted);">No matching cards found.</div>';
        if (moreBtn) moreBtn.style.display = 'none';
        return;
    }

    filtered.slice(0, webDbLimit).forEach(card => {
        const el = document.createElement('div');
        const isHoriz = card.isHorizontal || (card.type || '').toLowerCase().includes('barrier');
        const cLower = (card.color || 'neutral').trim().toLowerCase();
        const colorCls = ['red', 'blue', 'green', 'yellow', 'purple', 'white'].includes(cLower) ? `db-card-${cLower}` : 'db-card-neutral';
        el.className = `db-card-item ${colorCls}` + (isHoriz ? ' horiz' : '');
        el.innerHTML = `
            <img src="${card.url}" loading="lazy" onerror="handleWebCardImgError(this)">
            <span class="db-card-code">${card.code || card.id || ''}</span>
            <div class="db-card-name">${card.name}</div>
            <div class="db-card-meta">${card.type || 'Card'} &bull; ${card.color || 'Neutral'}</div>
        `;
        el.onclick = () => openWebCardModal(card);
        grid.appendChild(el);
    });

    if (moreBtn) moreBtn.style.display = filtered.length > webDbLimit ? 'inline-flex' : 'none';
}

function showMoreWebsiteCards() {
    webDbLimit += 30;
    renderWebsiteCardDb();
}

function openWebCardModal(card) {
    document.getElementById('wcm-name').innerText = card.name;
    const img = document.getElementById('wcm-img');
    img.dataset.triedPng = '';
    img.src = card.url;
    img.onerror = () => handleWebCardImgError(img);
    document.getElementById('wcm-meta').innerText = `${card.code ? card.code + ' • ' : ''}${card.type} • ${card.color} • Cost: ${card.cost}`;
    document.getElementById('wcm-stats').innerText = `ATK: ${card.atk} | DEF: ${card.def || card.hp || '-'}`;
    document.getElementById('wcm-text').innerText = card.text || 'No ability text.';
    document.getElementById('web-card-modal').className = 'modal-visible';
}
function closeWebCardModal() { document.getElementById('web-card-modal').className = 'modal-hidden'; }

function initWebsiteSupabase() {
    if (typeof window.supabase === 'undefined') return;
    webSbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
    webSbClient.auth.onAuthStateChange((_e, session) => updateWebClubState(session?.user || null));
    webSbClient.auth.getSession().then(({ data }) => updateWebClubState(data?.session?.user || null));
    loadRecentPublicUniverses();
}

function updateWebClubState(user) {
    webUser = user;
    const btn = document.getElementById('web-club-btn');
    const outView = document.getElementById('web-club-logged-out');
    const inView = document.getElementById('web-club-logged-in');
    const info = document.getElementById('wc-profile-info');
    if (user) {
        const handle = user.user_metadata?.username || user.email.split('@')[0];
        if (btn) btn.innerText = `👤 @${handle}`;
        if (outView) outView.style.display = 'none';
        if (inView) inView.style.display = 'block';
        if (info) info.innerHTML = `Signed in as <b style="color:var(--crystal-green);">@${handle}</b> (${user.email}). Your account is synced with the Digital Origins app.`;
    } else {
        if (btn) btn.innerText = '👤 D-Ranger Club';
        if (outView) outView.style.display = 'block';
        if (inView) inView.style.display = 'none';
    }
}

async function loadRecentPublicUniverses() {
    const strip = document.getElementById('web-universes-strip');
    if (!strip || !webSbClient) return;
    try {
        const { data, error } = await webSbClient
            .from('universes')
            .select('id, title, realm_focus, main_count, likes_count, profiles!universes_user_id_fkey(username, display_name)')
            .eq('is_public', true)
            .order('updated_at', { ascending: false })
            .limit(4);
        if (error || !data || data.length === 0) {
            strip.innerHTML = '<div style="color:var(--text-muted); font-size:13px;">Be the first D-Ranger to publish a Universe in the Deck Builder!</div>';
            return;
        }
        strip.innerHTML = data.map(u => {
            const who = u.profiles?.display_name || u.profiles?.username || 'D-Ranger';
            return `<a href="UofL_v5.html?view=explorer" style="text-decoration:none; background:#090d18; border:1px solid #26314d; border-radius:8px; padding:12px; display:block;">
                <div style="font-weight:800; color:#fff; font-size:13.5px;">${u.title}</div>
                <div style="font-size:11.5px; color:var(--tech-cyan); margin-top:3px;">by @${who} &bull; ${u.realm_focus || 'Mixed'}</div>
                <div style="font-size:11px; color:var(--text-muted); margin-top:6px;">${u.main_count || 0} Cards &bull; ✨ ${u.likes_count || 0} Resonance</div>
            </a>`;
        }).join('');
    } catch (e) {}
}

function openWebClubModal() { const m = document.getElementById('web-club-modal'); if (m) m.className = 'modal-visible'; }
function closeWebClubModal() { const m = document.getElementById('web-club-modal'); if (m) m.className = 'modal-hidden'; }
function setWebClubMode(mode) {
    webClubMode = mode;
    const u = document.getElementById('wc-username');
    if (u) u.style.display = mode === 'signup' ? 'block' : 'none';
}
async function submitWebClubAuth() {
    if (!webSbClient) return;
    const email = document.getElementById('wc-email').value.trim();
    const password = document.getElementById('wc-password').value;
    const username = document.getElementById('wc-username').value.trim();
    const st = document.getElementById('wc-status');
    st.style.display = 'block';
    st.style.color = '#94a3b8';
    st.innerText = 'Authenticating...';
    try {
        if (webClubMode === 'signup') {
            const { error } = await webSbClient.auth.signUp({ email, password, options: { data: { username: username || email.split('@')[0] } } });
            if (error) throw error;
        } else {
            const { error } = await webSbClient.auth.signInWithPassword({ email, password });
            if (error) throw error;
        }
        st.style.color = '#00e676';
        st.innerText = 'Success!';
    } catch (err) {
        st.style.color = '#ff5252';
        st.innerText = err.message || 'Authentication failed.';
    }
}
async function webClubSignOut() {
    if (webSbClient) await webSbClient.auth.signOut();
}

window.addEventListener('DOMContentLoaded', () => {
    renderSocialUpdates();
    renderDiscordIntegration();
    loadWebsiteCardDatabase();
    initWebsiteSupabase();
});

async function renderDiscordIntegration() {
    document.querySelectorAll('.discord-invite-link').forEach(a => {
        a.href = DISCORD_CONFIG.inviteUrl;
    });
    if (DISCORD_CONFIG.widgetJsonUrl) {
        try {
            const resp = await fetch(DISCORD_CONFIG.widgetJsonUrl);
            if (resp.ok) {
                const data = await resp.json();
                if (data.instant_invite) {
                    DISCORD_CONFIG.inviteUrl = data.instant_invite;
                    document.querySelectorAll('.discord-invite-link').forEach(a => {
                        a.href = data.instant_invite;
                    });
                }
                const onlineEl = document.getElementById('discord-online-count');
                if (onlineEl && typeof data.presence_count === 'number') {
                    onlineEl.innerText = `🟢 ${data.presence_count} D-Rangers Online Now`;
                    onlineEl.style.display = 'inline-block';
                }
            }
        } catch (e) {}
    }
}
