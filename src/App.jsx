import { useState, useEffect, useCallback } from "react";

// ─── TRADUCTIONS ───────────────────────────────────────────────────────────────
const LANGS = {
  fr: {
    flag: "🇫🇷", label: "Français",
    title: "AMALUR TOUR",
    subtitle: "Tableau de bord",
    newBooking: "+ Nouvelle réservation",
    tabs: { dashboard: "📊 Tableau de bord", calendar: "📅 Calendrier", list: "📋 Réservations" },
    stats: {
      upcoming: "Réservations à venir", upcomingSub: (n) => `${n} participants au total`,
      confirmed: "Confirmées", confirmedSub: "toutes dates confondues",
      pending: "En attente", pendingSub: "à confirmer",
      cancelled: "Annulées", cancelledSub: "ce mois",
    },
    byPlatform: "Réservations par plateforme",
    nextVisits: "Prochaines visites",
    noUpcoming: "Aucune réservation à venir.",
    noResults: "Aucune réservation trouvée.",
    allPlatforms: "Toutes les plateformes",
    allCities: "Toutes les villes",
    allStatuses: "Tous les statuts",
    modal: {
      new: "Nouvelle réservation", edit: "Modifier la réservation",
      tour: "Visite", date: "Date", seats: "Participants",
      platform: "Plateforme", status: "Statut", client: "Nom du client",
      notes: "Notes (optionnel)", notesPlaceholder: "Langue, demandes spéciales...",
      clientPlaceholder: "Prénom Nom",
      cancel: "Annuler", save: "Enregistrer", create: "Créer",
      clientRequired: "Merci d'entrer le nom du client.",
    },
    deleteConfirm: "Supprimer cette réservation ?",
    statuses: { confirmed: "Confirmée", pending: "En attente", cancelled: "Annulée" },
    loading: "Chargement...",
    legend: "Légende",
    weekDays: ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"],
    locale: "fr-FR",
  },
  en: {
    flag: "🇬🇧", label: "English",
    title: "AMALUR TOUR",
    subtitle: "Dashboard",
    newBooking: "+ New booking",
    tabs: { dashboard: "📊 Dashboard", calendar: "📅 Calendar", list: "📋 Bookings" },
    stats: {
      upcoming: "Upcoming bookings", upcomingSub: (n) => `${n} participants total`,
      confirmed: "Confirmed", confirmedSub: "all dates",
      pending: "Pending", pendingSub: "to confirm",
      cancelled: "Cancelled", cancelledSub: "this month",
    },
    byPlatform: "Bookings by platform",
    nextVisits: "Upcoming tours",
    noUpcoming: "No upcoming bookings.",
    noResults: "No bookings found.",
    allPlatforms: "All platforms",
    allCities: "All cities",
    allStatuses: "All statuses",
    modal: {
      new: "New booking", edit: "Edit booking",
      tour: "Tour", date: "Date", seats: "Participants",
      platform: "Platform", status: "Status", client: "Client name",
      notes: "Notes (optional)", notesPlaceholder: "Language, special requests...",
      clientPlaceholder: "First Last",
      cancel: "Cancel", save: "Save", create: "Create",
      clientRequired: "Please enter the client's name.",
    },
    deleteConfirm: "Delete this booking?",
    statuses: { confirmed: "Confirmed", pending: "Pending", cancelled: "Cancelled" },
    loading: "Loading...",
    legend: "Legend",
    weekDays: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    locale: "en-GB",
  },
  es: {
    flag: "🇪🇸", label: "Español",
    title: "AMALUR TOUR",
    subtitle: "Panel de control",
    newBooking: "+ Nueva reserva",
    tabs: { dashboard: "📊 Panel", calendar: "📅 Calendario", list: "📋 Reservas" },
    stats: {
      upcoming: "Reservas próximas", upcomingSub: (n) => `${n} participantes en total`,
      confirmed: "Confirmadas", confirmedSub: "todas las fechas",
      pending: "Pendientes", pendingSub: "por confirmar",
      cancelled: "Canceladas", cancelledSub: "este mes",
    },
    byPlatform: "Reservas por plataforma",
    nextVisits: "Próximas visitas",
    noUpcoming: "No hay reservas próximas.",
    noResults: "No se encontraron reservas.",
    allPlatforms: "Todas las plataformas",
    allCities: "Todas las ciudades",
    allStatuses: "Todos los estados",
    modal: {
      new: "Nueva reserva", edit: "Editar reserva",
      tour: "Visita", date: "Fecha", seats: "Participantes",
      platform: "Plataforma", status: "Estado", client: "Nombre del cliente",
      notes: "Notas (opcional)", notesPlaceholder: "Idioma, peticiones especiales...",
      clientPlaceholder: "Nombre Apellido",
      cancel: "Cancelar", save: "Guardar", create: "Crear",
      clientRequired: "Por favor, introduce el nombre del cliente.",
    },
    deleteConfirm: "¿Eliminar esta reserva?",
    statuses: { confirmed: "Confirmada", pending: "Pendiente", cancelled: "Cancelada" },
    loading: "Cargando...",
    legend: "Leyenda",
    weekDays: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"],
    locale: "es-ES",
  },
};

// ─── DONNÉES ───────────────────────────────────────────────────────────────────
const PLATFORMS = {
  viator:       { label: "Viator",       color: "#E8472A", bg: "#FEF0ED" },
  getyourguide: { label: "GetYourGuide", color: "#FF5533", bg: "#FFF0EE" },
  civitatis:    { label: "Civitatis",    color: "#1A6B3C", bg: "#EAF4EE" },
  direct:       { label: "Site direct",  color: "#2C5282", bg: "#EBF2FA" },
};

const CITIES = ["Biarritz", "Bayonne", "Saint-Jean-de-Luz", "Hendaye", "Anglet", "Espelette"];

const TOURS = [
  { id:"t1", name:{ fr:"Vieille Ville de Bayonne",      en:"Old Town of Bayonne",           es:"Casco Antiguo de Bayona"       }, city:"Bayonne",           duration:"2h",   capacity:12 },
  { id:"t2", name:{ fr:"Biarritz & la Grande Plage",    en:"Biarritz & the Grand Beach",    es:"Biarritz y la Gran Playa"      }, city:"Biarritz",          duration:"2h30", capacity:10 },
  { id:"t3", name:{ fr:"Saint-Jean-de-Luz & Ciboure",   en:"Saint-Jean-de-Luz & Ciboure",   es:"San Juan de Luz y Ciboure"    }, city:"Saint-Jean-de-Luz", duration:"2h",   capacity:12 },
  { id:"t4", name:{ fr:"Route du Piment d'Espelette",   en:"Espelette Pepper Route",        es:"Ruta del Pimiento de Espelette"}, city:"Espelette",         duration:"3h",   capacity:8  },
  { id:"t5", name:{ fr:"Côte des Basques & Anglet",     en:"Basque Coast & Anglet",         es:"Costa Vasca y Anglet"          }, city:"Anglet",            duration:"2h",   capacity:10 },
];

const STATUS_COLORS = {
  confirmed: { color:"#1A6B3C", bg:"#EAF4EE" },
  pending:   { color:"#B45309", bg:"#FEF3C7" },
  cancelled: { color:"#9B1C1C", bg:"#FEE2E2" },
};

function todayStr() { return new Date().toISOString().slice(0,10); }
function formatShort(dateStr, locale) {
  return new Date(dateStr+"T12:00:00").toLocaleDateString(locale, { day:"2-digit", month:"short" });
}

const SAMPLE_BOOKINGS = [
  { id:"b1", tourId:"t1", platform:"viator",       date:"2026-04-05", seats:4, clientName:"Martin Dupont",  status:"confirmed", notes:"" },
  { id:"b2", tourId:"t2", platform:"getyourguide", date:"2026-04-07", seats:2, clientName:"Sophie Laurent", status:"confirmed", notes:"" },
  { id:"b3", tourId:"t3", platform:"civitatis",    date:"2026-04-10", seats:6, clientName:"Carlos Ruiz",    status:"pending",   notes:"Groupe espagnol" },
  { id:"b4", tourId:"t1", platform:"direct",       date:"2026-04-12", seats:3, clientName:"Emma Bernard",   status:"confirmed", notes:"" },
  { id:"b5", tourId:"t4", platform:"viator",       date:"2026-04-15", seats:5, clientName:"John Smith",     status:"confirmed", notes:"Famille anglaise" },
  { id:"b6", tourId:"t5", platform:"getyourguide", date:"2026-04-18", seats:2, clientName:"Léa Morin",      status:"cancelled", notes:"" },
];

// ─── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang]               = useState("fr");
  const [tab, setTab]                 = useState("dashboard");
  const [bookings, setBookings]       = useState([]);
  const [showModal, setShowModal]     = useState(false);
  const [editBooking, setEditBooking] = useState(null);
  const [filterPlatform, setFP]       = useState("all");
  const [filterCity, setFC]           = useState("all");
  const [filterStatus, setFS]         = useState("all");
  const [loaded, setLoaded]           = useState(false);
  const [calMonth, setCalMonth]       = useState(() => {
    const d = new Date(); return { year:d.getFullYear(), month:d.getMonth() };
  });

  const t = LANGS[lang];

  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get("amalur-bookings");
        setBookings(result?.value ? JSON.parse(result.value) : SAMPLE_BOOKINGS);
      } catch { setBookings(SAMPLE_BOOKINGS); }
      setLoaded(true);
    })();
  }, []);

  const save = useCallback(async (nb) => {
    setBookings(nb);
    try { await window.storage.set("amalur-bookings", JSON.stringify(nb)); } catch {}
  }, []);

  const deleteBooking = (id) => { if (confirm(t.deleteConfirm)) save(bookings.filter(b => b.id !== id)); };
  const saveBooking   = (b)  => {
    if (b.id && bookings.find(x => x.id === b.id)) save(bookings.map(x => x.id === b.id ? b : x));
    else save([...bookings, { ...b, id:"b"+Date.now() }]);
    setShowModal(false); setEditBooking(null);
  };
  const openEdit = (b) => { setEditBooking(b); setShowModal(true); };
  const openNew  = ()  => { setEditBooking(null); setShowModal(true); };

  const today      = todayStr();
  const upcoming   = bookings.filter(b => b.date >= today && b.status !== "cancelled");
  const totalSeats = upcoming.reduce((s,b) => s+b.seats, 0);
  const byPlatform = Object.keys(PLATFORMS).map(p => ({
    p, count: bookings.filter(b => b.platform===p && b.status!=="cancelled").length,
  }));

  const filtered = bookings.filter(b => {
    const tour = TOURS.find(x => x.id===b.tourId);
    if (filterPlatform!=="all" && b.platform!==filterPlatform) return false;
    if (filterCity!=="all"     && tour?.city!==filterCity)     return false;
    if (filterStatus!=="all"   && b.status!==filterStatus)     return false;
    return true;
  }).sort((a,b) => a.date.localeCompare(b.date));

  const calDays = (() => {
    const { year, month } = calMonth;
    const first = new Date(year, month, 1).getDay();
    const days  = new Date(year, month+1, 0).getDate();
    return { offset:(first+6)%7, days };
  })();
  const getDayBookings = (day) => {
    const ds = `${calMonth.year}-${String(calMonth.month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
    return bookings.filter(b => b.date===ds && b.status!=="cancelled");
  };

  if (!loaded) return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100vh", background:"#FAF7F2", fontFamily:"Georgia,serif", color:"#7C5C3E" }}>
      {t.loading}
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:"#FAF7F2", fontFamily:"'Georgia',serif" }}>

      {/* HEADER */}
      <header style={{ background:"#1C3A2E", color:"#F5EDD8", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64, position:"sticky", top:0, zIndex:100, boxShadow:"0 2px 12px rgba(0,0,0,.2)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:22 }}>🌊</span>
          <div>
            <div style={{ fontSize:17, fontWeight:"bold", letterSpacing:1 }}>{t.title}</div>
            <div style={{ fontSize:10, opacity:.6, letterSpacing:2, textTransform:"uppercase" }}>{t.subtitle}</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          {/* Sélecteur langue */}
          <div style={{ display:"flex", gap:3, background:"rgba(255,255,255,.1)", borderRadius:12, padding:"5px 7px" }}>
            {Object.entries(LANGS).map(([code, l]) => (
              <button key={code} onClick={() => setLang(code)} title={l.label} style={{
                background: lang===code ? "#F5EDD8":"transparent",
                border:"none", borderRadius:8, padding:"4px 9px", cursor:"pointer",
                fontSize:20, lineHeight:1, transition:"all .18s",
                boxShadow: lang===code ? "0 1px 5px rgba(0,0,0,.25)":"none",
                transform: lang===code ? "scale(1.18)":"scale(1)",
              }}>
                {l.flag}
              </button>
            ))}
          </div>
          <button onClick={openNew} style={{ background:"#C0392B", color:"#fff", border:"none", borderRadius:8, padding:"8px 18px", cursor:"pointer", fontSize:13, fontFamily:"inherit", fontWeight:"bold", letterSpacing:.5 }}>
            {t.newBooking}
          </button>
        </div>
      </header>

      {/* NAV */}
      <nav style={{ background:"#2D5A42", display:"flex", gap:0, padding:"0 24px" }}>
        {["dashboard","calendar","list"].map(key => (
          <button key={key} onClick={() => setTab(key)} style={{ background:tab===key?"#FAF7F2":"transparent", color:tab===key?"#1C3A2E":"#A8C5B0", border:"none", padding:"12px 20px", cursor:"pointer", fontSize:13, fontFamily:"inherit", fontWeight:tab===key?"bold":"normal", borderRadius:tab===key?"6px 6px 0 0":0, transition:"all .2s" }}>
            {t.tabs[key]}
          </button>
        ))}
      </nav>

      <main style={{ padding:24, maxWidth:1100, margin:"0 auto" }}>

        {/* DASHBOARD */}
        {tab==="dashboard" && (
          <div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16, marginBottom:28 }}>
              <StatCard icon="🗓️" label={t.stats.upcoming}  value={upcoming.length}                                   sub={t.stats.upcomingSub(totalSeats)} />
              <StatCard icon="✅" label={t.stats.confirmed} value={bookings.filter(b=>b.status==="confirmed").length} sub={t.stats.confirmedSub} />
              <StatCard icon="⏳" label={t.stats.pending}   value={bookings.filter(b=>b.status==="pending").length}   sub={t.stats.pendingSub} />
              <StatCard icon="❌" label={t.stats.cancelled} value={bookings.filter(b=>b.status==="cancelled").length} sub={t.stats.cancelledSub} />
            </div>

            <div style={{ background:"#fff", borderRadius:12, padding:20, marginBottom:20, border:"1px solid #E8E0D4" }}>
              <h3 style={{ margin:"0 0 16px", color:"#1C3A2E", fontSize:15 }}>{t.byPlatform}</h3>
              <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                {byPlatform.map(({ p, count }) => (
                  <div key={p} style={{ background:PLATFORMS[p].bg, border:`2px solid ${PLATFORMS[p].color}`, borderRadius:10, padding:"12px 20px", textAlign:"center", minWidth:100 }}>
                    <div style={{ fontSize:24, fontWeight:"bold", color:PLATFORMS[p].color }}>{count}</div>
                    <div style={{ fontSize:12, color:"#555", marginTop:2 }}>{PLATFORMS[p].label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background:"#fff", borderRadius:12, padding:20, border:"1px solid #E8E0D4" }}>
              <h3 style={{ margin:"0 0 16px", color:"#1C3A2E", fontSize:15 }}>{t.nextVisits}</h3>
              {upcoming.slice(0,5).map(b => {
                const tour = TOURS.find(x => x.id===b.tourId);
                const plat = PLATFORMS[b.platform];
                return (
                  <div key={b.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:"1px solid #F0E8DC" }}>
                    <div style={{ background:"#F5EDD8", borderRadius:8, padding:"6px 10px", textAlign:"center", minWidth:50 }}>
                      <div style={{ fontSize:11, color:"#7C5C3E", fontWeight:"bold" }}>{formatShort(b.date, t.locale)}</div>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:14, color:"#1C3A2E", fontWeight:"bold" }}>{tour?.name[lang]}</div>
                      <div style={{ fontSize:12, color:"#888" }}>{b.clientName} — {b.seats} pers. — {tour?.city}</div>
                    </div>
                    <span style={{ background:plat.bg, color:plat.color, borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:"bold" }}>{plat.label}</span>
                  </div>
                );
              })}
              {upcoming.length===0 && <p style={{ color:"#aaa", fontSize:13 }}>{t.noUpcoming}</p>}
            </div>
          </div>
        )}

        {/* CALENDRIER */}
        {tab==="calendar" && (
          <div style={{ background:"#fff", borderRadius:12, padding:20, border:"1px solid #E8E0D4" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
              <button onClick={() => setCalMonth(m => { const d=new Date(m.year,m.month-1); return { year:d.getFullYear(), month:d.getMonth() }; })} style={navBtn}>←</button>
              <h2 style={{ margin:0, color:"#1C3A2E", fontSize:18 }}>
                {new Date(calMonth.year, calMonth.month).toLocaleDateString(t.locale, { month:"long", year:"numeric" })}
              </h2>
              <button onClick={() => setCalMonth(m => { const d=new Date(m.year,m.month+1); return { year:d.getFullYear(), month:d.getMonth() }; })} style={navBtn}>→</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4 }}>
              {t.weekDays.map(d => (
                <div key={d} style={{ textAlign:"center", fontSize:11, color:"#888", fontWeight:"bold", padding:"6px 0", letterSpacing:1 }}>{d}</div>
              ))}
              {Array(calDays.offset).fill(null).map((_,i) => <div key={"e"+i} />)}
              {Array(calDays.days).fill(null).map((_,i) => {
                const day = i+1;
                const dayBookings = getDayBookings(day);
                const ds = `${calMonth.year}-${String(calMonth.month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
                const isToday = ds===today;
                return (
                  <div key={day} style={{ minHeight:64, background:isToday?"#FEF3C7":dayBookings.length>0?"#F0F7F3":"#FAF7F2", borderRadius:8, padding:4, border:isToday?"2px solid #D97706":"1px solid #E8E0D4" }}>
                    <div style={{ fontSize:12, fontWeight:isToday?"bold":"normal", color:isToday?"#D97706":"#444", marginBottom:2 }}>{day}</div>
                    {dayBookings.slice(0,2).map(b => {
                      const plat = PLATFORMS[b.platform];
                      return (
                        <div key={b.id} onClick={() => openEdit(b)} style={{ background:plat.color, color:"#fff", borderRadius:4, padding:"2px 4px", fontSize:9, marginBottom:2, cursor:"pointer", overflow:"hidden", whiteSpace:"nowrap", textOverflow:"ellipsis" }}>
                          {plat.label.slice(0,3)} · {b.seats}p
                        </div>
                      );
                    })}
                    {dayBookings.length>2 && <div style={{ fontSize:9, color:"#888" }}>+{dayBookings.length-2}</div>}
                  </div>
                );
              })}
            </div>
            <div style={{ display:"flex", gap:12, marginTop:16, flexWrap:"wrap", alignItems:"center" }}>
              <span style={{ fontSize:11, color:"#888", fontWeight:"bold" }}>{t.legend} :</span>
              {Object.entries(PLATFORMS).map(([key,p]) => (
                <div key={key} style={{ display:"flex", alignItems:"center", gap:4, fontSize:11, color:"#555" }}>
                  <div style={{ width:10, height:10, background:p.color, borderRadius:2 }} />{p.label}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LISTE */}
        {tab==="list" && (
          <div>
            <div style={{ display:"flex", gap:12, marginBottom:16, flexWrap:"wrap" }}>
              <select value={filterPlatform} onChange={e=>setFP(e.target.value)} style={selectStyle}>
                <option value="all">{t.allPlatforms}</option>
                {Object.entries(PLATFORMS).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
              <select value={filterCity} onChange={e=>setFC(e.target.value)} style={selectStyle}>
                <option value="all">{t.allCities}</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={filterStatus} onChange={e=>setFS(e.target.value)} style={selectStyle}>
                <option value="all">{t.allStatuses}</option>
                {Object.keys(STATUS_COLORS).map(k => <option key={k} value={k}>{t.statuses[k]}</option>)}
              </select>
            </div>
            <div style={{ background:"#fff", borderRadius:12, border:"1px solid #E8E0D4", overflow:"hidden" }}>
              {filtered.length===0 && <div style={{ padding:32, textAlign:"center", color:"#aaa" }}>{t.noResults}</div>}
              {filtered.map((b,i) => {
                const tour   = TOURS.find(x => x.id===b.tourId);
                const plat   = PLATFORMS[b.platform];
                const status = STATUS_COLORS[b.status];
                return (
                  <div key={b.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 16px", borderBottom:i<filtered.length-1?"1px solid #F0E8DC":"none" }} onMouseEnter={e=>e.currentTarget.style.background="#FDFAF5"} onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
                    <div style={{ minWidth:60, textAlign:"center" }}>
                      <div style={{ fontSize:11, color:"#7C5C3E", fontWeight:"bold", background:"#F5EDD8", borderRadius:6, padding:"4px 6px" }}>
                        {formatShort(b.date, t.locale)}
                      </div>
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontWeight:"bold", color:"#1C3A2E", fontSize:14 }}>{tour?.name[lang]}</div>
                      <div style={{ fontSize:12, color:"#888" }}>{b.clientName} · {b.seats} pers. · {tour?.city}</div>
                      {b.notes && <div style={{ fontSize:11, color:"#aaa", fontStyle:"italic" }}>{b.notes}</div>}
                    </div>
                    <span style={{ background:plat.bg, color:plat.color, borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:"bold", whiteSpace:"nowrap" }}>{plat.label}</span>
                    <span style={{ background:status.bg, color:status.color, borderRadius:20, padding:"3px 10px", fontSize:11, whiteSpace:"nowrap" }}>{t.statuses[b.status]}</span>
                    <div style={{ display:"flex", gap:6 }}>
                      <button onClick={() => openEdit(b)} style={iconBtn}>✏️</button>
                      <button onClick={() => deleteBooking(b.id)} style={iconBtn}>🗑️</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {showModal && (
        <BookingModal booking={editBooking} lang={lang} t={t} onSave={saveBooking} onClose={() => { setShowModal(false); setEditBooking(null); }} />
      )}
    </div>
  );
}

// ─── COMPOSANTS ───────────────────────────────────────────────────────────────
function StatCard({ icon, label, value, sub }) {
  return (
    <div style={{ background:"#fff", borderRadius:12, padding:"18px 20px", border:"1px solid #E8E0D4", display:"flex", alignItems:"flex-start", gap:14 }}>
      <div style={{ fontSize:28 }}>{icon}</div>
      <div>
        <div style={{ fontSize:26, fontWeight:"bold", color:"#1C3A2E", lineHeight:1 }}>{value}</div>
        <div style={{ fontSize:13, color:"#555", marginTop:2 }}>{label}</div>
        <div style={{ fontSize:11, color:"#aaa", marginTop:2 }}>{sub}</div>
      </div>
    </div>
  );
}

function BookingModal({ booking, lang, t, onSave, onClose }) {
  const [form, setForm] = useState(booking || {
    tourId:"t1", platform:"viator", date:todayStr(), seats:2, clientName:"", status:"confirmed", notes:""
  });
  const set = (k,v) => setForm(f => ({ ...f, [k]:v }));

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ background:"#FAF7F2", borderRadius:16, padding:28, width:"100%", maxWidth:480, boxShadow:"0 20px 60px rgba(0,0,0,.3)" }}>
        <h2 style={{ margin:"0 0 20px", color:"#1C3A2E", fontSize:18 }}>{booking ? t.modal.edit : t.modal.new}</h2>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <Label text={t.modal.tour}>
            <select value={form.tourId} onChange={e=>set("tourId",e.target.value)} style={inputStyle}>
              {TOURS.map(tour => <option key={tour.id} value={tour.id}>{tour.name[lang]} — {tour.city}</option>)}
            </select>
          </Label>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <Label text={t.modal.date}>
              <input type="date" value={form.date} onChange={e=>set("date",e.target.value)} style={inputStyle} />
            </Label>
            <Label text={t.modal.seats}>
              <input type="number" min={1} max={20} value={form.seats} onChange={e=>set("seats",Number(e.target.value))} style={inputStyle} />
            </Label>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <Label text={t.modal.platform}>
              <select value={form.platform} onChange={e=>set("platform",e.target.value)} style={inputStyle}>
                {Object.entries(PLATFORMS).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </Label>
            <Label text={t.modal.status}>
              <select value={form.status} onChange={e=>set("status",e.target.value)} style={inputStyle}>
                {Object.keys(STATUS_COLORS).map(k => <option key={k} value={k}>{t.statuses[k]}</option>)}
              </select>
            </Label>
          </div>
          <Label text={t.modal.client}>
            <input type="text" value={form.clientName} onChange={e=>set("clientName",e.target.value)} placeholder={t.modal.clientPlaceholder} style={inputStyle} />
          </Label>
          <Label text={t.modal.notes}>
            <textarea value={form.notes} onChange={e=>set("notes",e.target.value)} rows={2} placeholder={t.modal.notesPlaceholder} style={{ ...inputStyle, resize:"vertical" }} />
          </Label>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:20, justifyContent:"flex-end" }}>
          <button onClick={onClose} style={{ background:"#E8E0D4", color:"#555", border:"none", borderRadius:8, padding:"10px 18px", cursor:"pointer", fontFamily:"inherit" }}>{t.modal.cancel}</button>
          <button onClick={() => { if (!form.clientName) return alert(t.modal.clientRequired); onSave(form); }} style={{ background:"#1C3A2E", color:"#fff", border:"none", borderRadius:8, padding:"10px 18px", cursor:"pointer", fontFamily:"inherit", fontWeight:"bold" }}>
            {booking ? t.modal.save : t.modal.create}
          </button>
        </div>
      </div>
    </div>
  );
}

function Label({ text, children }) {
  return (
    <div>
      <div style={{ fontSize:11, color:"#7C5C3E", fontWeight:"bold", marginBottom:5, letterSpacing:.5, textTransform:"uppercase" }}>{text}</div>
      {children}
    </div>
  );
}

const inputStyle  = { width:"100%", padding:"9px 12px", borderRadius:8, border:"1px solid #D4C9B8", background:"#fff", fontFamily:"inherit", fontSize:14, color:"#1C3A2E", boxSizing:"border-box" };
const selectStyle = { ...inputStyle, cursor:"pointer", maxWidth:220 };
const navBtn      = { background:"#F5EDD8", border:"1px solid #D4C9B8", borderRadius:8, padding:"6px 14px", cursor:"pointer", fontSize:16, color:"#1C3A2E" };
const iconBtn     = { background:"transparent", border:"none", cursor:"pointer", fontSize:14, padding:"4px 6px", borderRadius:6 };
