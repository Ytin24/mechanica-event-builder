import { useState } from 'react'

interface EventConfig {
  id: string; name: string; version: string; secret: string
  branding: { title: string; subtitle: string; accentColor: string; accentColorHover: string; backgroundColor: string; logoUrl: string; splashTexts: string[] }
  ui: { showInstances: boolean; showMods: boolean; showAccount: boolean; showSettings: boolean; allowModInstall: boolean; allowInstanceCreate: boolean; playButtonText: string }
  minecraft: { version: string; loader: string; loaderVersion: string; minMemory: number; maxMemory: number }
  server: { host: string; port: number; autoConnect: boolean }
  mods: { required: { name: string; url: string; sha256: string; filename: string }[]; forbidden: string[] }
  integrity: { enabled: boolean; strict: boolean; checkBeforeLaunch: boolean; blockOnFailure: boolean }
  discord: { enabled: boolean; details: string; state: string; buttonLabel: string; buttonUrl: string }
}

const def: EventConfig = {
  id: 'my-event', name: 'My Event', version: '1.0', secret: '',
  branding: { title: 'My Launcher', subtitle: 'Event Edition', accentColor: '#4CAF50', accentColorHover: '#66BB6A', backgroundColor: '#1A1A2E', logoUrl: '', splashTexts: ['Welcome!', 'Have fun!'] },
  ui: { showInstances: false, showMods: false, showAccount: true, showSettings: true, allowModInstall: false, allowInstanceCreate: false, playButtonText: 'P L A Y' },
  minecraft: { version: '1.21.11', loader: 'fabric', loaderVersion: '0.18.4', minMemory: 2048, maxMemory: 4096 },
  server: { host: 'mc.example.com', port: 25565, autoConnect: true },
  mods: { required: [], forbidden: ['wurst', 'meteor-client', 'baritone'] },
  integrity: { enabled: true, strict: false, checkBeforeLaunch: true, blockOnFailure: true },
  discord: { enabled: true, details: 'Playing on My Server', state: 'Event Edition', buttonLabel: 'Join Event', buttonUrl: '' },
}

export default function App() {
  const [c, setC] = useState<EventConfig>(def)
  const [tab, setTab] = useState('branding')
  const [copied, setCopied] = useState(false)

  const u = (path: string, val: any) => {
    setC(p => { const n = JSON.parse(JSON.stringify(p)); const k = path.split('.'); let o = n; for (let i = 0; i < k.length - 1; i++) o = o[k[i]]; o[k[k.length - 1]] = val; return n })
  }

  const copy = () => { navigator.clipboard.writeText(JSON.stringify(c, null, 2)); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  const dl = () => { const b = new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'event.json'; a.click() }

  const tabs = [['branding','Branding'],['ui','UI'],['minecraft','MC'],['server','Server'],['mods','Mods'],['integrity','Integrity'],['discord','Discord']]

  return (
    <div className="min-h-screen flex" style={{fontFamily:"'Segoe UI Variable',system-ui,sans-serif"}}>
      <div className="w-1/2 p-6 overflow-y-auto border-r border-slate-700/50 bg-slate-900">
        <h1 className="text-2xl font-bold mb-1 text-white">Mechanica Event Builder</h1>
        <p className="text-slate-400 text-sm mb-6">Create event.json for your Minecraft server</p>
        <div className="grid grid-cols-3 gap-3 mb-5">
          <I l="Event ID" v={c.id} o={v=>u('id',v)} />
          <I l="Name" v={c.name} o={v=>u('name',v)} />
          <I l="Secret" v={c.secret} o={v=>u('secret',v)} t="password" />
        </div>
        <div className="flex gap-1 mb-4 flex-wrap">
          {tabs.map(([id,lb])=><button key={id} onClick={()=>setTab(id)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${tab===id?'bg-slate-600 text-white':'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>{lb}</button>)}
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 space-y-3">
          {tab==='branding'&&<><I l="Title" v={c.branding.title} o={v=>u('branding.title',v)}/><I l="Subtitle" v={c.branding.subtitle} o={v=>u('branding.subtitle',v)}/><div className="grid grid-cols-2 gap-3"><CI l="Accent" v={c.branding.accentColor} o={v=>u('branding.accentColor',v)}/><CI l="Background" v={c.branding.backgroundColor} o={v=>u('branding.backgroundColor',v)}/></div><I l="Logo URL" v={c.branding.logoUrl} o={v=>u('branding.logoUrl',v)}/><I l="Splash Texts (comma)" v={c.branding.splashTexts.join(', ')} o={v=>u('branding.splashTexts',v.split(',').map(s=>s.trim()).filter(Boolean))}/></>}
          {tab==='ui'&&<><T l="Show Instances" v={c.ui.showInstances} o={v=>u('ui.showInstances',v)}/><T l="Show Mods" v={c.ui.showMods} o={v=>u('ui.showMods',v)}/><T l="Show Account" v={c.ui.showAccount} o={v=>u('ui.showAccount',v)}/><T l="Show Settings" v={c.ui.showSettings} o={v=>u('ui.showSettings',v)}/><T l="Allow mod install" v={c.ui.allowModInstall} o={v=>u('ui.allowModInstall',v)}/><T l="Allow instance create" v={c.ui.allowInstanceCreate} o={v=>u('ui.allowInstanceCreate',v)}/><I l="Play Button Text" v={c.ui.playButtonText} o={v=>u('ui.playButtonText',v)}/></>}
          {tab==='minecraft'&&<><I l="MC Version" v={c.minecraft.version} o={v=>u('minecraft.version',v)}/><select className="w-full bg-slate-700 rounded-lg px-3 py-2 text-sm text-white" value={c.minecraft.loader} onChange={e=>u('minecraft.loader',e.target.value)}><option value="vanilla">Vanilla</option><option value="fabric">Fabric</option><option value="quilt">Quilt</option><option value="forge">Forge</option><option value="neoforge">NeoForge</option></select><I l="Loader Version" v={c.minecraft.loaderVersion} o={v=>u('minecraft.loaderVersion',v)}/><div className="grid grid-cols-2 gap-3"><I l="Min Memory" v={String(c.minecraft.minMemory)} o={v=>u('minecraft.minMemory',+v)}/><I l="Max Memory" v={String(c.minecraft.maxMemory)} o={v=>u('minecraft.maxMemory',+v)}/></div></>}
          {tab==='server'&&<><I l="Host" v={c.server.host} o={v=>u('server.host',v)}/><I l="Port" v={String(c.server.port)} o={v=>u('server.port',+v)}/><T l="Auto Connect" v={c.server.autoConnect} o={v=>u('server.autoConnect',v)}/></>}
          {tab==='mods'&&<><I l="Forbidden (comma)" v={c.mods.forbidden.join(', ')} o={v=>u('mods.forbidden',v.split(',').map(s=>s.trim()).filter(Boolean))}/><p className="text-xs text-slate-500">Required mods: add in JSON directly</p></>}
          {tab==='integrity'&&<><T l="Enabled" v={c.integrity.enabled} o={v=>u('integrity.enabled',v)}/><T l="Strict (no extra jars)" v={c.integrity.strict} o={v=>u('integrity.strict',v)}/><T l="Check before launch" v={c.integrity.checkBeforeLaunch} o={v=>u('integrity.checkBeforeLaunch',v)}/><T l="Block on failure" v={c.integrity.blockOnFailure} o={v=>u('integrity.blockOnFailure',v)}/></>}
          {tab==='discord'&&<><T l="Discord RPC" v={c.discord.enabled} o={v=>u('discord.enabled',v)}/><I l="Details" v={c.discord.details} o={v=>u('discord.details',v)}/><I l="State" v={c.discord.state} o={v=>u('discord.state',v)}/><I l="Button Label" v={c.discord.buttonLabel} o={v=>u('discord.buttonLabel',v)}/></>}
        </div>
        <div className="mt-6 flex gap-3">
          <button onClick={copy} className="px-6 py-2.5 rounded-xl font-semibold text-white transition hover:brightness-110" style={{background:c.branding.accentColor}}>{copied?'Copied!':'Copy JSON'}</button>
          <button onClick={dl} className="px-6 py-2.5 bg-slate-700 rounded-xl font-semibold hover:bg-slate-600 transition">Download</button>
        </div>
      </div>

      {/* Preview */}
      <div className="w-1/2 p-6 flex items-center justify-center bg-[#0a0a12]">
        <Preview c={c}/>
      </div>
    </div>
  )
}

function Preview({c}:{c:EventConfig}) {
  const a = c.branding.accentColor, bg = c.branding.backgroundColor||'#1A1A2E'
  return (
    <div className="w-[480px] rounded-2xl overflow-hidden shadow-2xl" style={{background:bg,border:'1px solid rgba(255,255,255,0.08)'}}>
      <div className="h-8 flex items-center px-3 gap-2" style={{background:'rgba(255,255,255,0.05)'}}>
        <div className="w-3 h-3 rounded-full bg-red-500/60"/><div className="w-3 h-3 rounded-full bg-yellow-500/60"/><div className="w-3 h-3 rounded-full bg-green-500/60"/>
        <span className="text-xs text-slate-400 ml-2">{c.branding.title}</span>
      </div>
      <div className="flex h-[360px]">
        <div className="w-12 flex flex-col items-center py-3 gap-3" style={{background:'rgba(255,255,255,0.03)'}}>
          <NI active l="🏠"/>{c.ui.showInstances&&<NI l="📦"/>}{c.ui.showMods&&<NI l="🧩"/>}<div className="flex-1"/>{c.ui.showAccount&&<NI l="👤"/>}{c.ui.showSettings&&<NI l="⚙"/>}
        </div>
        <div className="flex-1 p-6 flex flex-col items-center justify-center gap-5">
          <div className="text-center">
            <div className="text-3xl font-bold tracking-[0.2em] opacity-10">{(c.branding.title||'MECHANICA').toUpperCase().slice(0,12)}</div>
            <div className="text-xs italic opacity-50" style={{color:a}}>{c.branding.splashTexts?.[0]||c.branding.subtitle}</div>
          </div>
          <div className="w-64 h-9 rounded-lg flex items-center px-3 text-sm text-slate-400" style={{background:'rgba(255,255,255,0.08)',border:'1px solid rgba(255,255,255,0.1)'}}>
            {c.name} · {c.minecraft.version}
          </div>
          <button className="px-12 py-3 rounded-xl text-white font-semibold text-lg tracking-wider shadow-lg" style={{background:`linear-gradient(135deg,${a},${c.branding.accentColorHover||a})`}}>
            {c.ui.playButtonText||'P L A Y'}
          </button>
          <div className="flex gap-2 w-full">
            <SC l="SERVER" v={c.server.host.split('.')[0]} cl={a}/>
            <SC l="MODS" v={`${c.mods.required.length}`} cl="#2196F3"/>
            <SC l="MC" v={c.minecraft.version} cl="#FF9800"/>
          </div>
        </div>
      </div>
    </div>
  )
}

function NI({l,active}:{l:string;active?:boolean}){return<div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs ${active?'bg-white/10':'text-slate-500 hover:bg-white/5'}`}>{l}</div>}
function SC({l,v,cl}:{l:string;v:string;cl:string}){return<div className="flex-1 rounded-lg p-2.5" style={{background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.08)'}}><div className="text-[9px] tracking-widest opacity-40">{l}</div><div className="text-sm font-bold mt-0.5" style={{color:cl}}>{v}</div></div>}
function I({l,v,o,t}:{l:string;v:string;o:(v:string)=>void;t?:string}){return<div><label className="text-xs text-slate-400 mb-1 block">{l}</label><input type={t||'text'} value={v} onChange={e=>o(e.target.value)} className="w-full bg-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-slate-500"/></div>}
function CI({l,v,o}:{l:string;v:string;o:(v:string)=>void}){return<div><label className="text-xs text-slate-400 mb-1 block">{l}</label><div className="flex gap-2"><input type="color" value={v} onChange={e=>o(e.target.value)} className="w-10 h-9 rounded cursor-pointer"/><input type="text" value={v} onChange={e=>o(e.target.value)} className="flex-1 bg-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none"/></div></div>}
function T({l,v,o}:{l:string;v:boolean;o:(v:boolean)=>void}){return<label className="flex items-center justify-between cursor-pointer"><span className="text-sm">{l}</span><div className={`w-10 h-5 rounded-full transition ${v?'bg-green-500':'bg-slate-600'} relative`} onClick={()=>o(!v)}><div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition ${v?'left-5':'left-0.5'}`}/></div></label>}
