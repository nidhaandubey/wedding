import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, CalendarDays, Clock3, MapPin, Music2, Volume2, VolumeX, Heart, Menu, X, Send, Sparkles, Flower2, Play, Pause } from "lucide-react";
import { translate } from "./hindi";
import wedding from "./data/wedding.json";

const { couple, events } = wedding;
const weddingDate = new Date(wedding.wedding.date);

function countdownTo(target) {
  const ms = Math.max(0, target - new Date());
  return { days: Math.floor(ms / 86400000), hours: Math.floor(ms / 3600000) % 24, minutes: Math.floor(ms / 60000) % 60, seconds: Math.floor(ms / 1000) % 60 };
}
function SectionTitle({ kicker, title, note, light = false }) {
  return <div className={`section-title ${light ? "light" : ""}`}>
    <div className="kicker"><i />{kicker}<i /></div><h2>{title}</h2>{note && <p>{note}</p>}
  </div>;
}
function ElephantGuide({ active, progress, walking, back }) {
  const messages = {
    home: "Padhariye! Our story begins in Banaras.",
    story: "A little love, a lot of blessings.",
    countdown: "The big day is getting closer!",
    tilak: "Shubh aarambh — let the celebrations begin.",
    mehendi: "Mehendi ki raat, music aur masti!",
    haldi: "Haldi, sunshine and happy faces.",
    wedding: "The moment we've all been waiting for.",
    gallery: "Little glimpses of a lifetime of memories.",
    venue: "See you in the heart of Banaras!",
    travel: "Come, let me show you Kashi.",
    rsvp: "Ask us anything. We are happy to help!"
  };
  return <div className={`walker ${walking?"walking":""}`} style={{"--p":progress/100}} aria-hidden="true">
    <div className="elephant-message">{messages[active] || messages.story}</div>
    <div className="elephant-art" style={{transform:back?"none":"scaleX(-1)"}}>
      <span className="elephant-crown">✦</span>
      <svg viewBox="0 0 180 150" role="img" aria-label="Illustrated royal Indian wedding elephant">
        <ellipse cx="89" cy="120" rx="60" ry="8" fill="#321018" opacity=".13"/>
        <path d="M35 70 Q37 36 82 34 Q125 31 139 66 L142 105 Q137 119 119 116 L115 92 L101 92 L99 119 L83 119 L81 91 L62 91 L59 119 L43 119 L42 91 Q29 89 27 76Z" fill="#d8b77d" stroke="#80502f" strokeWidth="3"/>
        <path d="M34 62 Q9 58 14 91 Q17 109 31 104 Q39 99 35 88 Q29 77 39 75" fill="#d8b77d" stroke="#80502f" strokeWidth="3" strokeLinecap="round"/>
        <path d="M30 57 Q12 35 26 26 Q45 20 49 48Z" fill="#b77a65" stroke="#80502f" strokeWidth="3"/>
        <path d="M43 48 Q61 29 82 33 Q103 29 123 49 L119 70 L48 70Z" fill="#8d3040" stroke="#d9b66e" strokeWidth="3"/>
        <path d="M48 52 Q82 30 119 52" fill="none" stroke="#e8cf91" strokeWidth="4"/>
        <path d="M60 54 L70 69 L80 54 L90 69 L100 54 L110 69" fill="none" stroke="#e8cf91" strokeWidth="2"/>
        <circle cx="47" cy="70" r="3" fill="#321018"/>
        <path d="M48 83 Q67 91 88 83" fill="none" stroke="#80502f" strokeWidth="2"/>
        <path d="M88 35 L89 22 L97 31 L106 18 L108 36" fill="#d9b66e" stroke="#80502f" strokeWidth="2"/>
        <circle cx="89" cy="17" r="5" fill="#b63e45"/>
        <path d="M43 119 L43 132 M60 119 L60 132 M99 119 L99 132 M117 116 L117 132" stroke="#80502f" strokeWidth="6" strokeLinecap="round"/>
        <path d="M41 132 L58 132 M96 132 L121 132" stroke="#8d3040" strokeWidth="5" strokeLinecap="round"/>
        <path d="M119 76 Q136 75 140 88" fill="none" stroke="#80502f" strokeWidth="2"/>
        <circle cx="136" cy="89" r="3" fill="#d9b66e"/>
        <path d="M66 75 Q82 70 100 75" stroke="#d9b66e" strokeWidth="3" fill="none"/>
      </svg>
      <span className="elephant-bell">✧</span>
    </div>
  </div>;
}

function Ganesh() {
  return <svg className="ganesh" viewBox="0 0 100 100" role="img" aria-label="Shri Ganesh" fill="none" stroke="#e3bd72" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="50" cy="50" r="47" strokeWidth="1.5"/>
    <path d="M36 31 L40 18 L46 24 L50 11 L54 24 L60 18 L64 31 Z"/>
    <path d="M36 36 C18 28 9 46 19 58 C25 65 33 62 37 56 M64 36 C82 28 91 46 81 58 C75 65 67 62 63 56"/>
    <path d="M36 31 C35 45 37 54 44 59 C46 70 44 79 52 83 C61 87 69 79 64 72 C61 68 56 71 58 75 M64 31 C65 45 63 54 56 59 C55 66 55 70 58 75"/>
    <path d="M40 57 Q33 65 27 62 M42 44 q3 -3 6 0 M53 44 q3 -3 6 0 M47 35 q3 7 6 0"/>
  </svg>;
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [guest, setGuest] = useState(new URLSearchParams(location.search).get("guest") || "");
  const [countdown, setCountdown] = useState(countdownTo(weddingDate));
  const [musicOn, setMusicOn] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const audioRef = useRef(null);
  const activeSongRef = useRef("");
  const [rsvp, setRsvp] = useState({ topic: "I will attend", phone: "", people: "2", note: "" });
  const [walk, setWalk] = useState({ walking: false, back: false });
  const [slide, setSlide] = useState(0);
  const [lang, setLang] = useState("en");
  useEffect(() => {
    const root = document.querySelector(".app"), opts = { childList: true, subtree: true, characterData: true };
    document.documentElement.lang = lang;
    const watch = new MutationObserver(() => run());
    const run = () => { watch.disconnect(); translate(root, lang); watch.observe(root, opts); };
    run();
    return () => watch.disconnect();
  }, [lang]);
  const stopMusic = () => { audioRef.current?.pause(); setMusicOn(false); };
  useEffect(() => {
    const leave = () => { if (document.hidden) stopMusic(); };
    document.addEventListener("visibilitychange", leave);
    window.addEventListener("pagehide", stopMusic);
    return () => { document.removeEventListener("visibilitychange", leave); window.removeEventListener("pagehide", stopMusic); };
  }, []);
  useEffect(() => { const t = setInterval(() => setSlide(s => (s + 1) % wedding.media.hero.length), 6000); return () => clearInterval(t); }, []);

  useEffect(() => {
    const timer = setInterval(() => setCountdown(countdownTo(weddingDate)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ids = ["home", "story", "countdown", ...events.map(e => e.id), "venue", "travel", "rsvp"];
    let last = window.scrollY, stop;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0);
      setActiveSection(ids.filter(id => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * .55).pop() || "home");
      setWalk({ walking: true, back: window.scrollY < last }); last = window.scrollY;
      clearTimeout(stop); stop = setTimeout(() => setWalk(w => ({ ...w, walking: false })), 250);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { clearTimeout(stop); window.removeEventListener("scroll", onScroll); };
  }, [opened]);

  const sectionSong = useMemo(() => {
    const event = events.find(e => e.id === activeSection);
    return event?.musicFile || wedding.media.defaultMusicFile;
  }, [activeSection]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || activeSongRef.current === sectionSong) return;
    activeSongRef.current = sectionSong;
    audio.src = sectionSong;
    audio.load();
    if (musicOn) audio.play().catch(() => setMusicOn(false));
  }, [sectionSong, musicOn]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) { audio.pause(); setMusicOn(false); }
    else {
      try { await audio.play(); setMusicOn(true); }
      catch { setMusicOn(false); }
    }
  };

  const mapsUrl = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const whatsappUrl = useMemo(() => {
    const msg = `Namaste! I am ${guest} (${rsvp.phone}). Query: ${rsvp.topic}. Guests: ${rsvp.people}. ${rsvp.note}`;
    return `https://wa.me/${wedding.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }, [guest, rsvp]);

  const links = [["story","Our story"],["countdown","Countdown"],["functions","Functions"],["venue","Venue"],["travel","Travel"],["rsvp","Query"]];
  const navLinks = links.map(([id,label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>);

  return <div className="app">
    <audio ref={audioRef} loop preload="none" />
    <div className="announcement">✦　VARANASI, UTTAR PRADESH　✦　15 FEBRUARY 2027　✦</div>
    <header className="nav">
      <a href="#home" className="logo" onClick={stopMusic}><span className="logo-seal">श्री</span><span>THE WEDDING OF<small>Nidhi <b>&</b> Dilip</small></span></a>
      <nav>{navLinks}</nav>
      <button className="lang" onClick={() => setLang(lang === "en" ? "hi" : "en")}>{lang === "en" ? "हिन्दी" : "English"}</button>
      <button className={`music-toggle ${musicOn ? "playing" : ""}`} onClick={toggleMusic}>{musicOn ? <Volume2 size={16}/> : <Music2 size={16}/>} {musicOn ? "Music on" : "Music"}</button>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    {menuOpen && <div className="mobile-nav">{navLinks}</div>}

    {!opened && <section className="invitation-cover">
      <div className="cover-frame">
        <Ganesh />
        <div className="cover-topline">॥ श्री गणेशाय नमः ॥</div>
        <h1>{couple.bride}<em>&</em><br/>{couple.groom}</h1>
        <button className="open-button" onClick={() => { setOpened(true); toggleMusic(); }}>OPEN YOUR INVITATION <ArrowDown size={15}/></button>
      </div>
    </section>}

    <main className={opened ? "page visible" : "page"} aria-hidden={!opened}>
      <section className="hero" id="home">
        {wedding.media.hero.map((src,i)=><div key={src} className={`hero-bg slide ${i===slide?"on":""}`} style={{backgroundImage:`url("${src}")`}}/>)}
        <div className="petals" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i} style={{left:`${i*7+3}%`,animationDelay:`${i*.9}s`}}/>)}</div>
        <div className="hero-shade" />
        <div className="hero-content">
          <Ganesh />
          <div className="hindi-blessing">॥ श्री गणेशाय नमः ॥</div>
          <h1>{couple.bride}<span>&</span>{couple.groom}</h1>
          <a href="#story" className="scroll-cue">SCROLL TO EXPLORE <ArrowDown size={15}/></a>
        </div>
        <div className="hero-caption">GANGA · GRACE · FOREVER</div>
      </section>

      <section className="story section" id="story">
        <div className="story-photo" style={{backgroundImage:'url("photos/story.jpg")',backgroundSize:"cover",backgroundPosition:"center 25%"}} />
        <div className="story-copy">
          <p className="eyebrow">A NOTE FROM OUR FAMILIES</p>
          <h2>Some stories are<br/><em>written in the stars.</em></h2>
          <p>{wedding.wedding.intro}</p>
          <div className="family-sign"><span>{wedding.families.bride}</span><b>✦</b><span>{wedding.families.groom}</span></div>
          <div className="hindi-names">{couple.brideHindi} <i>♥</i> {couple.groomHindi}</div>
        </div>
      </section>

      <section className="countdown-section" id="countdown">
        <div className="countdown-backdrop">ॐ</div>
        <SectionTitle kicker="THE DAY IS APPROACHING" title={<>The countdown to <em>forever</em></>} note="A new chapter, a thousand blessings, and memories waiting to be made." light/>
        <div className="countdown-grid">{Object.entries(countdown).map(([unit,value]) => <div className="count-box" key={unit}><strong>{String(value).padStart(2,"0")}</strong><span>{unit}</span></div>)}</div>
        <p className="countdown-date">{wedding.wedding.dateLabel}</p>
      </section>

      <section className="function-intro section lawn" id="functions">
        <SectionTitle kicker="THE CELEBRATIONS" title={<>Rituals, rhythm <em>& joy</em></>} note="Four occasions, countless reasons to smile. We cannot wait to celebrate with you."/>
        <div className="timeline">
          {events.map((event,index) => <article className={`event event-${event.id}`} id={event.id} key={event.id}>
            <div className="event-date"><span>{String(index+1).padStart(2,"0")}</span><b>{event.date.split(",")[1]?.trim() || event.date}</b></div>
            <div className="event-card">
              <img className="event-photo" src={event.image} alt="Nidhi and Dilip" loading="lazy"/>
              <div className="event-icon">{event.id === "mehendi" ? "❀" : event.id === "haldi" ? "☼" : event.id === "wedding" ? "✧" : "ॐ"}</div>
              <p className="event-hindi">{event.hindi}</p>
              <h3>{event.name}</h3>
              <p className="event-description">{event.description}</p>
              <div className="event-details">
                <span><CalendarDays size={15}/>{event.date}</span>
                <span><Clock3 size={15}/>{event.time}</span>
                <span><MapPin size={15}/>{event.venue}</span>
              </div>
              <h4>Rituals in order</h4><ol className="rituals">{event.rituals.map(r=><li key={r}>{r}</li>)}</ol>
              <p><b>Colours and tips:</b> {event.colours}</p>
              <div className="event-bottom"><span>DRESS CODE · {event.dressCode}</span></div>
              {(event.mapUrl || event.address) && <a className="directions" href={event.mapUrl || mapsUrl(event.address)} target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowUpRight size={14}/></a>}
            </div>
            <div className="timeline-dot"/>
          </article>)}
        </div>
      </section>

      <section className="banaras-interlude">
        <div className="interlude-bg"/>
        <div className="interlude-content">
          <p className="eyebrow light">KASHI KI MITTI · GANGA KA AASHIRWAD</p>
          <h2>Not just a wedding.<br/><em>A little piece of Banaras.</em></h2>
          <p>Where every ghat has a story, every diya carries a prayer, and every celebration feels timeless.</p>
        </div>
      </section>

      <section className="venue-section" id="venue">
        <div className="venue-image"/>
        <div className="venue-copy">
          <p className="eyebrow light">THE WEDDING DESTINATION</p>
          <h2>Meet us in<br/><em>Shiv Aangan.</em></h2>
          <h3>{wedding.venue.name}</h3>
          <p>{wedding.venue.description}</p>
          <p className="venue-address"><MapPin size={16}/> Varanasi, Uttar Pradesh, India</p>
          <a className="gold-link" href={wedding.venue.mapUrl} target="_blank" rel="noreferrer">OPEN GOOGLE MAPS <ArrowUpRight size={15}/></a>
        </div>
      </section>

      <section className="travel section" id="travel">
        <SectionTitle kicker="FOR OUR GUESTS" title="Coming to Banaras" note="A few things to help you plan your visit."/>
        <div className="travel-grid">{[["By air","Lal Bahadur Shastri International Airport (VNS), Babatpur."],["By train","Varanasi Junction (Cantt), Banaras station, or Pt. Deen Dayal Upadhyaya Junction."],["Weather","Mid-February is usually pleasant by day and cool at night. Bring a light shawl."],["Morning","Sunrise boat ride and Subah-e-Banaras at Assi Ghat."],["Evening","Ganga aarti at Dashashwamedh Ghat. Arrive early."],["Darshan and more","Kashi Vishwanath temple, Sarnath, Banarasi paan and silk."]].map(([h,t])=><div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div>
      </section>

      <section className="rsvp section lawn" id="rsvp">
        <div className="rsvp-wrap">
          <div className="rsvp-flower">❀</div>
          <SectionTitle kicker="WE ARE HERE TO HELP" title="Send us your query" note="Ask about the functions, stay or travel, or tell us you are coming."/>
          <form onSubmit={e=>{e.preventDefault();window.open(whatsappUrl,"_blank","noopener,noreferrer");}}>
            <label>Your name<input value={guest} onChange={e=>setGuest(e.target.value)} required placeholder="Your name"/></label>
            <label>Mobile number<input type="tel" value={rsvp.phone} onChange={e=>setRsvp({...rsvp,phone:e.target.value})} required/></label>
            <label>Query about<select value={rsvp.topic} onChange={e=>setRsvp({...rsvp,topic:e.target.value})}>{["I will attend","Function timings","Venue and directions","Stay","Travel and pickup","I cannot attend","Something else"].map(t=><option key={t} value={t}>{t}</option>)}</select></label>
            <label>Number of guests<select value={rsvp.people} onChange={e=>setRsvp({...rsvp,people:e.target.value})}>{["1","2","3","4","5","6","7","8","9","10"].map(n=><option key={n}>{n}</option>)}</select></label>
            <label className="full">Your question or message<textarea rows="3" value={rsvp.note} onChange={e=>setRsvp({...rsvp,note:e.target.value})}/></label>
            <button className="send-rsvp" type="submit">SEND QUERY ON WHATSAPP <Send size={15}/></button>
          </form>
          <p className="rsvp-note">Your message will open in WhatsApp to <strong>8299797855</strong>. Press Send to confirm.</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-om">ॐ</div><p className="eyebrow light">WITH LOVE, PRAYERS & BLESSINGS</p>
        <h2>{couple.bride} <em>&</em> {couple.groom}</h2><p>{wedding.wedding.dateLabel} · VARANASI</p>
        <div className="footer-ornament">✦　❀　✦</div><p className="footer-small">WE CAN'T WAIT TO CELEBRATE WITH YOU</p>
        <p className="credits">Photos, Wikimedia Commons: {wedding.media.credits.map((n,i)=><a key={n} href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(n)}`} target="_blank" rel="noreferrer">[{i+1}] </a>)}</p>
        <a href="#home" className="back-top" onClick={stopMusic}>BACK TO TOP ↑</a>
      </footer>
    </main>

    {opened && <ElephantGuide active={activeSection} progress={progress} {...walk}/>}
    {opened && <button className={`floating-music ${musicOn ? "is-playing" : ""}`} onClick={toggleMusic} aria-label="Toggle wedding music">{musicOn ? <Pause size={17}/> : <Play size={17}/>}<span>{musicOn ? "PAUSE" : "PLAY MUSIC"}</span></button>}
  </div>;
}
