import { useEffect, useRef, useState } from "react";
import { displayPrice } from "../../utils/price";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ShieldCheck, ArrowRight, ArrowLeft, X } from "lucide-react";
import { getSimilarProjects, getUserViewed } from "../../api/api";

// ── storage ──────────────────────────────────────────────────────────────────
// Projects this browser opened, newest first (works without login). For a logged-in user the
// server's viewed list is merged in, so the row is the same on every device.
const KEY = "indiadeals_recent_projects";
const HIDDEN_KEY = "indiadeals_recent_hidden"; // { id: time hidden, "*": time of "Clear all" }
const MAX = 12;

const load = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "null");
    return v ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked: the row just stays empty
  }
};
const readLocal = () => {
  const list = load(KEY, []);
  return Array.isArray(list) ? list : [];
};

// location comes as an array, an object or a JSON string depending on how the project was saved
const firstLocation = (loc) => {
  let l = loc;
  for (let i = 0; i < 2; i++) {
    if (typeof l === "string") {
      try { l = JSON.parse(l); } catch { return { Address: l }; }
    }
    if (Array.isArray(l)) l = l[0];
  }
  return l && typeof l === "object" ? l : {};
};
const sectorOf = (loc) => {
  const m = `${loc.Locality || ""} ${loc.Address || ""}`.match(/sector[\s-]*(\d+[a-z]?)/i);
  return m ? `Sector ${m[1].toUpperCase()}` : "";
};

// same URL the All Projects page links to
export const projectUrl = (name, city, npxid) =>
  "/" + `${name}-${city}-npxid-${npxid}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

// A small snapshot of a full project, enough to draw its card
const snapshot = (d, url, at = Date.now()) => {
  const imgs = Array.isArray(d.images) ? d.images : [];
  const loc = firstLocation(d.location);
  const name = d.projectname || d.projecttitle || "Project";
  return {
    id: String(d._id),
    url: url || projectUrl(name, loc.City || "", d.npxid),
    name,
    image: imgs.find((i) => i.type === "cover")?.src || imgs.find((i) => i.type === "general")?.src || imgs[0]?.src || "",
    bhk: [...new Set((d.unitData || []).map((u) => u?.specs?.bhk).filter(Boolean))],
    propertyType: Array.isArray(d.propertyType) ? d.propertyType : d.propertyType ? [d.propertyType] : [],
    commercial: d.property === "commercial",
    place: [loc.Locality || sectorOf(loc), loc.City].filter(Boolean).join(", ") || loc.Address || "",
    price: d.price || "",
    possession: d.Possession || "",
    status: d.availabestatus || "",
    rera: !!d.rera,
    approved: d.approvalStatus === "approved",
    at,
  };
};

// only live projects with a picture make it into a row
const showable = (p) => !!p.image && p.approved !== false && !!p.url;

// Call when a project page has loaded
export const rememberProject = (d, url) => {
  if (!d?._id) return;
  const id = String(d._id);
  save(KEY, [snapshot(d, url), ...readLocal().filter((p) => p.id !== id)].slice(0, MAX));
};

// ── card + row ───────────────────────────────────────────────────────────────
const priceText = (p) => (displayPrice(p) ? `₹ ${displayPrice(p)}` : "Price on request");

function Card({ p, seen, onRemove }) {
  const label = p.possession ? `Possession from ${p.possession}` : p.status;
  const kind = p.commercial ? "Commercial Space" : "Apartment";
  const config = p.bhk?.length ? `${p.bhk.map((b) => String(b).replace(/\s*bhk/i, "")).join(", ")} BHK ` : p.propertyType?.length ? `${p.propertyType.join(", ")} ` : "";
  const sub = `${config}${kind}${p.place ? ` in ${p.place}` : ""}`;
  return (
    <div className="group relative w-[280px] sm:w-[335px] flex-shrink-0 snap-start">
      <Link to={p.url} className="block">
        <div className="relative h-[165px] sm:h-[185px] rounded-lg overflow-hidden bg-gray-100">
          {p.image
            ? <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            : <div className="w-full h-full grid place-items-center text-gray-400 text-sm">No image</div>}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
          {p.rera && (
            <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-black/45 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-white">
              <ShieldCheck size={14} /> RERA
            </span>
          )}
          {(seen || p.seen) && <span className={`absolute left-3 ${p.rera ? "top-12" : "top-3"} rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white`}>Seen</span>}
          {label && <span className="absolute bottom-3 left-4 text-[13px] font-semibold text-white">{label}</span>}
        </div>
        <h3 className="mt-3 text-[17px] font-bold text-[#001A2D] truncate">{p.name}</h3>
        <p className="text-sm text-gray-500 truncate">{sub}</p>
        <p className="mt-2 text-[17px] font-semibold text-[#001A2D] truncate">{priceText(p.price)}</p>
        <span className="text-sm font-semibold text-[#1D85DB] group-hover:underline">View Details</span>
      </Link>
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(p.id)}
          title="Remove from recently viewed"
          aria-label={`Remove ${p.name} from recently viewed`}
          className="absolute top-3 right-3 grid h-7 w-7 place-items-center rounded-full bg-black/45 text-white opacity-0 transition group-hover:opacity-100 hover:bg-black/70"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}

function ProjectRow({ title, list, seen, onRemove, action }) {
  const [edges, setEdges] = useState({ left: false, right: false });
  const track = useRef(null);
  const measure = () => {
    const el = track.current;
    if (!el) return;
    setEdges({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [list]);
  const scroll = (dir) => track.current?.scrollBy({ left: dir * (track.current.clientWidth * 0.8), behavior: "smooth" });

  if (!list.length) return null;
  return (
    <section className="py-8">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#001A2D]">{title}</h2>
        {action}
      </div>
      <div className="relative">
        <div ref={track} onScroll={measure} className="no-scrollbar flex gap-5 overflow-x-auto snap-x scroll-smooth pb-2">
          {list.map((p) => <Card key={p.id} p={p} seen={seen} onRemove={onRemove} />)}
        </div>
        {edges.left && (
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous"
            className="absolute left-2 top-[92px] -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-white text-[#1D85DB] shadow-lg hover:bg-gray-50">
            <ArrowLeft size={20} />
          </button>
        )}
        {edges.right && (
          <button type="button" onClick={() => scroll(1)} aria-label="Next"
            className="absolute right-2 top-[92px] -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-[#1D85DB] text-white shadow-lg hover:bg-[#1670bd]">
            <ArrowRight size={20} />
          </button>
        )}
      </div>
    </section>
  );
}

// ── Recently viewed ──────────────────────────────────────────────────────────
// currentId is left out so the page doesn't list itself
export default function RecentlyViewedProjects({ currentId, title = "Recently Viewed Projects" }) {
  const user = useSelector((s) => s.user);
  const [server, setServer] = useState([]);
  const [hidden, setHidden] = useState(() => load(HIDDEN_KEY, {}));
  const [local, setLocal] = useState([]);

  useEffect(() => { setLocal(readLocal()); }, [currentId]);

  // a logged-in user's views from every device
  useEffect(() => {
    if (!user?.loggedIn || !user?.id) { setServer([]); return; }
    let live = true;
    getUserViewed(user.id)
      .then(({ data }) => {
        if (!live || !data?.success) return;
        setServer((data.data || [])
          .filter((v) => v.propertyId?.npxid && v.propertyId?.purpose === "Project")
          .map((v) => snapshot(v.propertyId, null, new Date(v.updatedAt || v.createdAt).getTime())));
      })
      .catch(() => {});
    return () => { live = false; };
  }, [user?.loggedIn, user?.id, currentId]);

  // newest view of each project wins; hidden / cleared ones come back only if viewed again later
  const merged = new Map();
  for (const p of [...local, ...server]) {
    const have = merged.get(p.id);
    if (!have || p.at > have.at) merged.set(p.id, have ? { ...p, url: have.url || p.url } : p);
  }
  const list = [...merged.values()]
    .filter((p) => p.id !== String(currentId) && p.approved === true && showable(p) && p.at >Math.max(hidden["*"] || 0, hidden[p.id] || 0))
    .sort((a, b) => b.at - a.at)
    .slice(0, MAX);

  const hide = (patch) => {
    const next = { ...hidden, ...patch };
    save(HIDDEN_KEY, next);
    setHidden(next);
  };

  return (
    <ProjectRow
      title={title}
      list={list}
      seen
      onRemove={(id) => hide({ [id]: Date.now() })}
      action={<button type="button" onClick={() => hide({ "*": Date.now() })} className="text-sm font-medium text-gray-500 hover:text-red-600">Clear all</button>}
    />
  );
}

// ── Similar projects ─────────────────────────────────────────────────────────
export function SimilarProjects({ npxid, title = "Similar Projects" }) {
  const [list, setList] = useState([]);
  useEffect(() => {
    if (!npxid) return;
    let live = true;
    setList([]);
    getSimilarProjects(npxid)
      .then(({ data }) => {
        if (!live || !data?.success) return;
        const seen = new Set(readLocal().map((p) => p.id));
        setList((data.data || []).map((p) => ({
          id: String(p._id),
          url: projectUrl(p.projectname, p.city, p.npxid),
          name: p.projectname,
          image: p.image,
          bhk: p.bhk,
          propertyType: Array.isArray(p.propertyType) ? p.propertyType : p.propertyType ? [p.propertyType] : [],
          commercial: p.property === "commercial",
          place: [p.locality, p.city].filter(Boolean).join(", ") || p.address,
          price: p.price,
          possession: p.Possession,
          status: p.availabestatus,
          rera: p.rera,
          seen: seen.has(String(p._id)),
        })).filter(showable));
      })
      .catch(() => {});
    return () => { live = false; };
  }, [npxid]);

  return <ProjectRow title={title} list={list} />;
}
