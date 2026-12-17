"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { reply } from "./guide";

const subscribe = () => () => {};
const onPreview = () => /^(?:deploy-preview-\d+--)?comet-himalayan-paradise\.netlify\.app$/.test(window.location.hostname);
const server = () => false;
const initialTopics = ["CHP Enclave", "Second homes", "Short stay", "Plan a visit", "Pricing", "Contact"];
type Turn = ReturnType<typeof reply> & { question: string };

export function ChpChat() {
  const enabled = useSyncExternalStore(subscribe, onPreview, server);
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const topics = turns.at(-1)?.choices ?? initialTopics;
  const [draft, setDraft] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [turns, open]);

  if (!enabled || path.startsWith("/staff")) return null;
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  function ask(value:string) {
    const question = value.trim().slice(0,300);
    if (!question) return;
    setTurns(previous => [...previous.slice(-29), {question, ...reply(question,previous.at(-1)?.context)}]);
    setDraft("");
    field.current?.focus({preventScroll:true});
  }

  return <div className="fixed right-3 bottom-[max(76px,env(safe-area-inset-bottom))] z-[39] text-chp-forest sm:right-6" onKeyDown={e=>{if(e.key==="Escape" && open) close();}}>
    <button type="button" ref={trigger} aria-expanded={open} aria-controls={open?"chp-chat":undefined}
      onClick={()=>setOpen(!open)} className="ml-auto flex cursor-pointer items-center gap-2 rounded-full border border-white/40 bg-chp-forest px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#225743]">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d="M21 11a9 9 0 0 1-12 8.5L3 21l1.6-5A9 9 0 1 1 21 11Z"/><path d="m6.5 14 4-6 3 4 1.5-2 2.5 4"/></svg>
      {open?"Close chat":"Ask CHP"}
    </button>
    {open && <section id="chp-chat" role="dialog" aria-label="CHP guide" className="absolute right-0 bottom-15 flex h-[min(535px,calc(100dvh-9.5rem))] w-[min(370px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-black/10 bg-chp-cream text-sm shadow-2xl">
      <header className="flex items-center justify-between bg-chp-forest px-5 py-3 text-white">
        <div><h2 className="text-lg font-semibold">CHP Guide</h2><p className="text-xs text-white/80">English / हिन्दी</p></div>
        <button aria-label="Close guide" onClick={close} className="size-9 cursor-pointer rounded-full bg-white/10 text-xl">×</button>
      </header>
      <div role="log" aria-live="polite" ref={log} className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 leading-relaxed">
        <p className="rounded-2xl rounded-bl-sm bg-white p-3 shadow-sm">Welcome to CHP! What would you like to know?</p>
        {turns.map(({question,body,href,label},index)=><div key={index} className="space-y-2">
          <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm bg-chp-forest px-3 py-2 break-words text-white">{question}</p>
          <div className="mr-4 rounded-2xl rounded-bl-sm bg-white p-3 shadow-sm">
            <p>{body}</p>{href && <a href={href} target={href.startsWith("https")?"_blank":undefined} rel="noreferrer" className="mt-2 inline-block font-semibold underline underline-offset-4">{label} →</a>}
          </div>
        </div>)}
        <div className="flex flex-wrap gap-2">{topics.map(topic=><button key={topic} onClick={()=>ask(topic)} className="cursor-pointer rounded-full border border-chp-forest/30 px-3 py-2 text-xs font-medium hover:bg-chp-sage">{topic}</button>)}</div>
      </div>
      <form onSubmit={e=>{e.preventDefault();ask(draft)}} className="border-t border-black/10 bg-white p-3">
        <div className="flex items-center gap-2">
          <input ref={field} autoFocus maxLength={300} aria-label="Ask about CHP" autoComplete="off" placeholder="Ask about CHP…" value={draft} onChange={e=>setDraft(e.target.value)} className="min-w-0 flex-1 rounded-xl bg-chp-cream px-3 py-2 text-base"/>
          <button disabled={!draft.trim()} className="cursor-pointer rounded-xl bg-chp-forest px-4 py-2.5 font-medium text-white disabled:opacity-50">Send</button>
        </div>
        <div className="mt-2 flex justify-between px-1 text-xs text-slate-600"><span>Chat stays on this page.</span><button type="button" className="cursor-pointer underline" onClick={()=>{setTurns([]);setDraft("");field.current?.focus()}}>Clear chat</button></div>
      </form>
    </section>}
  </div>;
}
