import { useState, useMemo, useEffect, useRef } from "react";

// ─── BIKE DATABASE ───
const BIKES = [
  // INDIAN
  { id:1, brand:"Indian", model:"Scout Bobber", year:2026, style:"Bobber", engine:"1250cc V-Twin", engineCC:1250, hp:111, torque:82, weight:545, seat:25.9, fuel:3.4, price:12499, msrp:"$12,499", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch", cooling:"Liquid", trans:"6-Speed", link:"https://www.indianmotorcycle.com/en-us/scout-motorcycles/scout-bobber/", img:"https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80&fit=crop", desc:"Blacked out front to back with chopped fenders and headlight nacelle. Solo bobber-style seat with slammed 2-inch suspension for an aggressive custom stance." },
  { id:2, brand:"Indian", model:"Chief Bobber Dark Horse", year:2026, style:"Bobber", engine:"1890cc V-Twin", engineCC:1890, hp:122, torque:128, weight:670, seat:25.6, fuel:3.3, price:18999, msrp:"$18,999", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch", cooling:"Liquid", trans:"6-Speed", link:"https://www.indianmotorcycle.com/en-us/chief-motorcycles/chief-bobber/", img:"https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&q=80&fit=crop", desc:"Welded steel tube frame with large headlight bucket and nacelle. Low solo seat with forward pegs and mini ape bars for a commanding ride position." },
  { id:3, brand:"Indian", model:"Scout Sixty Bobber", year:2026, style:"Bobber", engine:"999cc V-Twin", engineCC:999, hp:85, torque:65, weight:515, seat:25.2, fuel:3.4, price:9999, msrp:"$9,999", faired:false, abs:true, rideModes:false, cruise:false, traction:false, display:"Analog", cooling:"Liquid", trans:"5-Speed", link:"https://www.indianmotorcycle.com/en-us/scout-sixty-motorcycles/scout-sixty-bobber/", img:"https://images.unsplash.com/photo-1580310614729-ccd69652491d?w=800&q=80&fit=crop", desc:"The most accessible Scout with stripped-down blacked-out design and short bobber rear fender. A bike you ride into, not out of." },
  { id:4, brand:"Indian", model:"Sport Scout RT", year:2026, style:"Sport Cruiser", engine:"1250cc V-Twin", engineCC:1250, hp:111, torque:82, weight:545, seat:26.1, fuel:3.4, price:14999, msrp:"$14,999", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch Touch", cooling:"Liquid", trans:"6-Speed", link:"https://www.indianmotorcycle.com/en-us/scout-motorcycles/", img:"https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80&fit=crop", desc:"New for 2026 — aggressive and capable with factory-fitted locking rigid saddlebags and a sportier riding stance." },
  { id:5, brand:"Indian", model:"Super Scout", year:2026, style:"Cruiser", engine:"1250cc V-Twin", engineCC:1250, hp:111, torque:82, weight:560, seat:25.6, fuel:4.2, price:16999, msrp:"$16,999", faired:true, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch Touch", cooling:"Liquid", trans:"6-Speed", link:"https://www.indianmotorcycle.com/en-us/scout-motorcycles/", img:"https://images.unsplash.com/photo-1622185135505-2d795003994a?w=800&q=80&fit=crop", desc:"When the goal is to hit the open road, the Super Scout ensures no corners are cut. Full fairing and saddlebags on the Scout platform." },

  // HARLEY-DAVIDSON
  { id:10, brand:"Harley-Davidson", model:"Street Bob", year:2026, style:"Bobber", engine:"1923cc M-E 117", engineCC:1923, hp:103, torque:118, weight:635, seat:26.0, fuel:3.5, price:14999, msrp:"$14,999", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch Analog", cooling:"Air/Oil", trans:"6-Speed", link:"https://www.harley-davidson.com/us/en/motorcycles/street-bob.html", img:"https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80&fit=crop", desc:"Mini ape-hanger bars, slim 3.5-gallon tank, and chopped rear fender. Custom bobber style straight from the factory with Milwaukee-Eight 117 power." },
  { id:11, brand:"Harley-Davidson", model:"Low Rider ST", year:2026, style:"Faired Cruiser", engine:"1923cc M-E 117 HO", engineCC:1923, hp:114, torque:128, weight:680, seat:27.1, fuel:5.0, price:23999, msrp:"$23,999", faired:true, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch Analog", cooling:"Air/Oil", trans:"6-Speed", link:"https://www.harley-davidson.com/us/en/motorcycles/low-rider-st.html", img:"https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800&q=80&fit=crop", desc:"FXRT-inspired frame-mounted fairing with lockable saddlebags. Milwaukee-Eight 117 HO delivers 114 hp — West Coast club-style meets modern tech." },
  { id:12, brand:"Harley-Davidson", model:"Low Rider S", year:2026, style:"Performance Cruiser", engine:"1923cc M-E 117 HO", engineCC:1923, hp:114, torque:128, weight:660, seat:27.2, fuel:3.5, price:18999, msrp:"$18,999", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch Analog", cooling:"Air/Oil", trans:"6-Speed", link:"https://www.harley-davidson.com/us/en/motorcycles/low-rider-s.html", img:"https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=800&q=80&fit=crop", desc:"Blacked-out trim with red performance accents and color-matched mini-fairing. Inverted 43mm fork maximizes lean angle for aggressive cornering." },
  { id:13, brand:"Harley-Davidson", model:"Fat Boy", year:2026, style:"Cruiser", engine:"1923cc M-E 117", engineCC:1923, hp:103, torque:118, weight:705, seat:26.3, fuel:5.0, price:22599, msrp:"$22,599", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch Analog", cooling:"Air/Oil", trans:"6-Speed", link:"https://www.harley-davidson.com/us/en/motorcycles/fat-boy.html", img:"https://images.unsplash.com/photo-1590536439905-8fcb65e75f62?w=800&q=80&fit=crop", desc:"Iconic steamroller stance with Lakester disc wheels and bold chrome finishes. Milwaukee-Eight 117 Custom engine for serious power." },
  { id:14, brand:"Harley-Davidson", model:"Breakout", year:2026, style:"Chopper", engine:"1923cc M-E 117", engineCC:1923, hp:103, torque:118, weight:665, seat:26.2, fuel:3.5, price:22999, msrp:"$22,999", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch Analog", cooling:"Air/Oil", trans:"6-Speed", link:"https://www.harley-davidson.com/us/en/motorcycles/breakout.html", img:"https://images.unsplash.com/photo-1525160354320-d8e92641c563?w=800&q=80&fit=crop", desc:"Long and lean profile with massive 240mm rear tire, 21-inch front wheel, and bobtail fender. The ultimate head-turning chopper." },
  { id:15, brand:"Harley-Davidson", model:"Sportster S", year:2026, style:"Sport", engine:"1252cc Rev Max", engineCC:1252, hp:121, torque:94, weight:502, seat:28.5, fuel:2.9, price:15999, msrp:"$15,999", faired:false, abs:true, rideModes:true, cruise:false, traction:true, display:"4-inch TFT", cooling:"Liquid", trans:"6-Speed", link:"https://www.harley-davidson.com/us/en/motorcycles/sportster-s.html", img:"https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?w=800&q=80&fit=crop", desc:"Liquid-cooled Revolution Max 1250T V-Twin with aggressive forward-leaning stance. A modern departure with 121 hp." },
  { id:16, brand:"Harley-Davidson", model:"Heritage Classic", year:2026, style:"Cruiser", engine:"1923cc M-E 117", engineCC:1923, hp:103, torque:118, weight:740, seat:26.0, fuel:5.0, price:19999, msrp:"$19,999", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"4-inch Analog", cooling:"Air/Oil", trans:"6-Speed", link:"https://www.harley-davidson.com/us/en/motorcycles/heritage-classic.html", img:"https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800&q=80&fit=crop", desc:"Looks like it rolled out of the 1950s but rides like a 2026 motorcycle. Leather saddlebags and windshield from the factory." },
  { id:17, brand:"Harley-Davidson", model:"Nightster", year:2026, style:"Sport", engine:"975cc Rev Max", engineCC:975, hp:89, torque:70, weight:481, seat:27.0, fuel:2.9, price:9999, msrp:"$9,999", faired:false, abs:true, rideModes:false, cruise:false, traction:true, display:"LCD", cooling:"Liquid", trans:"6-Speed", link:"https://www.harley-davidson.com/us/en/motorcycles/nightster.html", img:"https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=800&q=80&fit=crop", desc:"The lightest Harley at 481 lbs with a manageable 975cc engine. A great entry point for new riders at $9,999." },

  // TRIUMPH
  { id:20, brand:"Triumph", model:"Bonneville Bobber", year:2026, style:"Bobber", engine:"1200cc P-Twin", engineCC:1200, hp:77, torque:78, weight:546, seat:27.1, fuel:3.7, price:14795, msrp:"$14,795", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"LCD", cooling:"Liquid", trans:"6-Speed", link:"https://www.triumphmotorcycles.com/motorcycles/classic/bonneville-bobber/", img:"https://images.unsplash.com/photo-1547549082-6bc09f2049ae?w=800&q=80&fit=crop", desc:"The original custom icon — stripped-back style, wire-spoke wheels, wide flat bars and distinctive hardtail-look cage. Updated with cornering ABS for 2026." },
  { id:21, brand:"Triumph", model:"Bonneville Speedmaster", year:2026, style:"Cruiser", engine:"1200cc P-Twin", engineCC:1200, hp:77, torque:78, weight:562, seat:27.5, fuel:3.7, price:14795, msrp:"$14,795", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"LCD", cooling:"Liquid", trans:"6-Speed", link:"https://www.triumphmotorcycles.com/motorcycles/classic/bonneville/bonneville-speedmaster", img:"https://images.unsplash.com/photo-1558981852-426c6c22a060?w=800&q=80&fit=crop", desc:"Laid-back British custom cruiser with Bonneville soul. Two-up seat, pulled-back bars, and touring-friendly ergos with new wider seats for 2026." },
  { id:22, brand:"Triumph", model:"Rocket 3 Storm R", year:2026, style:"Power Cruiser", engine:"2458cc Triple", engineCC:2458, hp:180, torque:166, weight:700, seat:29.5, fuel:4.8, price:24995, msrp:"$24,995", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"TFT Color", cooling:"Liquid", trans:"6-Speed", link:"https://www.triumphmotorcycles.com/motorcycles/rocket-3/rocket-3-storm", img:"https://images.unsplash.com/photo-1558980394-4c7c9299fe96?w=800&q=80&fit=crop", desc:"World's largest production motorcycle engine — 2,458cc triple producing 180 hp and 166 lb-ft of torque. Brembo Stylema brakes and Showa suspension." },
  { id:23, brand:"Triumph", model:"Rocket 3 Storm GT", year:2026, style:"GT Cruiser", engine:"2458cc Triple", engineCC:2458, hp:180, torque:166, weight:720, seat:29.5, fuel:4.8, price:27145, msrp:"$27,145", faired:true, abs:true, rideModes:true, cruise:true, traction:true, display:"TFT Color", cooling:"Liquid", trans:"6-Speed", link:"https://www.triumphmotorcycles.com/motorcycles/rocket-3/rocket-3-storm", img:"https://images.unsplash.com/photo-1596550568786-a25875fdfc4f?w=800&q=80&fit=crop", desc:"Touring-oriented with forward controls, pulled-back bars, passenger backrest, heated grips, and windscreen. Same monstrous 2,458cc triple." },
  { id:24, brand:"Triumph", model:"Speed Twin 1200", year:2026, style:"Roadster", engine:"1200cc P-Twin", engineCC:1200, hp:100, torque:81, weight:434, seat:31.2, fuel:3.7, price:13395, msrp:"$13,395", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"LCD", cooling:"Liquid", trans:"6-Speed", link:"https://www.triumphmotorcycles.com/motorcycles/classic/speed-twin/speed-twin-1200", img:"https://images.unsplash.com/photo-1615172282427-fc5683ae14d2?w=800&q=80&fit=crop", desc:"The modern roadster with classic Bonneville DNA. 100 hp with aggressive styling, Brembo brakes, and a lightweight 434 lb package." },

  // HONDA
  { id:30, brand:"Honda", model:"Rebel 1100", year:2026, style:"Cruiser", engine:"1083cc P-Twin", engineCC:1083, hp:81, torque:68, weight:487, seat:27.5, fuel:3.6, price:9599, msrp:"$9,599", faired:false, abs:true, rideModes:true, cruise:true, traction:true, display:"5-inch TFT", cooling:"Liquid", trans:"6-Speed", link:"https://powersports.honda.com/motorcycle/cruiser/rebel-1100", img:"https://images.unsplash.com/photo-1633789242441-8a4206b77340?w=800&q=80&fit=crop", desc:"Redefines the modern cruiser with Africa Twin-derived parallel-twin power. Low center of gravity, 43mm fork, and available DCT automatic transmission." },
  { id:31, brand:"Honda", model:"Rebel 1100T", year:2026, style:"Faired Cruiser", engine:"1083cc P-Twin", engineCC:1083, hp:81, torque:68, weight:520, seat:27.5, fuel:3.6, price:11499, msrp:"$11,499", faired:true, abs:true, rideModes:true, cruise:true, traction:true, display:"5-inch TFT", cooling:"Liquid", trans:"6-Speed", link:"https://powersports.honda.com/motorcycle/cruiser/rebel-1100", img:"https://images.unsplash.com/photo-1612810806563-4cb8265db55f?w=800&q=80&fit=crop", desc:"Rebel soul with bagger attitude. Batwing-style fairing, hard saddlebags, and Honda's legendary parallel-twin power for highway touring comfort." },
  { id:32, brand:"Honda", model:"Rebel 500", year:2026, style:"Cruiser", engine:"471cc P-Twin", engineCC:471, hp:46, torque:30, weight:408, seat:27.2, fuel:2.9, price:6299, msrp:"$6,299", faired:false, abs:true, rideModes:false, cruise:false, traction:false, display:"LCD", cooling:"Liquid", trans:"6-Speed", link:"https://powersports.honda.com/motorcycle/cruiser/rebel-500", img:"https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&q=80&fit=crop", desc:"Honda's best-selling cruiser — approachable, comfortable, and affordable. Great for beginners stepping up or experienced riders seeking simplicity." },
  { id:33, brand:"Honda", model:"Rebel 300 E-Clutch", year:2026, style:"Entry Cruiser", engine:"286cc Single", engineCC:286, hp:27, torque:19, weight:364, seat:27.2, fuel:2.9, price:5199, msrp:"$5,199", faired:false, abs:true, rideModes:false, cruise:false, traction:false, display:"LCD", cooling:"Liquid", trans:"6-Speed E-Clutch", link:"https://powersports.honda.com/motorcycle/cruiser/rebel-300", img:"https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=800&q=80&fit=crop", desc:"Now with Honda E-Clutch automated clutch control for the ultimate beginner-friendly cruiser. Low seat, light weight, controllable power." },

  // KAWASAKI
  { id:40, brand:"Kawasaki", model:"Vulcan S", year:2026, style:"Sport Cruiser", engine:"649cc P-Twin", engineCC:649, hp:61, torque:46, weight:498, seat:27.8, fuel:3.7, price:7649, msrp:"$7,649", faired:false, abs:false, rideModes:false, cruise:false, traction:false, display:"Analog", cooling:"Liquid", trans:"6-Speed", link:"https://www.kawasaki.com/en-us/motorcycle/vulcan/sport-cruiser/vulcan-s", img:"https://images.unsplash.com/photo-1622547748225-3fc4abd2cde0?w=800&q=80&fit=crop", desc:"Not your average cruiser. Ninja 650-derived parallel-twin with ERGO-FIT adjustable ergonomics for a customized rider fit." },
  { id:41, brand:"Kawasaki", model:"Vulcan S ABS", year:2026, style:"Sport Cruiser", engine:"649cc P-Twin", engineCC:649, hp:61, torque:46, weight:502, seat:27.8, fuel:3.7, price:8149, msrp:"$8,149", faired:false, abs:true, rideModes:false, cruise:false, traction:false, display:"Analog", cooling:"Liquid", trans:"6-Speed", link:"https://www.kawasaki.com/en-us/motorcycle/vulcan/sport-cruiser/vulcan-s-abs", img:"https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=800&q=80&fit=crop", desc:"All the Vulcan S goodness plus ABS for added confidence. Light handling, relaxed ergonomics, and excellent fuel economy." },
  { id:42, brand:"Kawasaki", model:"Eliminator", year:2026, style:"Entry Cruiser", engine:"451cc P-Twin", engineCC:451, hp:45, torque:31, weight:388, seat:27.0, fuel:3.2, price:6499, msrp:"$6,499", faired:false, abs:false, rideModes:false, cruise:false, traction:false, display:"LCD", cooling:"Liquid", trans:"6-Speed", link:"https://www.kawasaki.com/en-us/motorcycle/cruiser/eliminator", img:"https://images.unsplash.com/photo-1558980664-3a031cf67ea8?w=800&q=80&fit=crop", desc:"Modern urban cruiser with trellis frame and a compact 451cc parallel-twin. Accessible and affordable with classic cruiser proportions." },
];

const BRANDS = ["All","Indian","Harley-Davidson","Triumph","Honda","Kawasaki"];
const STYLES = ["All","Bobber","Cruiser","Sport Cruiser","Faired Cruiser","Performance Cruiser","Power Cruiser","GT Cruiser","Chopper","Sport","Roadster","Entry Cruiser"];
const BRAND_COLORS = {"Indian":"#c41e3a","Harley-Davidson":"#f26522","Triumph":"#1a73e8","Honda":"#cc0000","Kawasaki":"#6bba1e"};

const formatNum = n => n?.toLocaleString?.() ?? n;

// ─── MAIN APP ───
export default function App() {
  const [page, setPage] = useState("showcase");
  const [brandFilter, setBrandFilter] = useState("All");
  const [styleFilter, setStyleFilter] = useState("All");
  const [sortBy, setSortBy] = useState("brand");
  const [sortDir, setSortDir] = useState("asc");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  const filtered = useMemo(() => {
    let b = BIKES.filter(x => {
      if (brandFilter !== "All" && x.brand !== brandFilter) return false;
      if (styleFilter !== "All" && x.style !== styleFilter) return false;
      if (search && !`${x.brand} ${x.model} ${x.style} ${x.engine}`.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
    b.sort((a, b2) => {
      let va = a[sortBy], vb = b2[sortBy];
      if (typeof va === "string") va = va.toLowerCase();
      if (typeof vb === "string") vb = vb.toLowerCase();
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return b;
  }, [brandFilter, styleFilter, sortBy, sortDir, search]);

  const toggleSort = col => {
    if (sortBy === col) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortBy(col); setSortDir("asc"); }
  };

  const stats = useMemo(() => {
    if (!filtered.length) return null;
    const avg = k => Math.round(filtered.reduce((s,x) => s + x[k], 0) / filtered.length);
    return {
      count: filtered.length,
      avgHP: avg("hp"), avgTorque: avg("torque"), avgPrice: avg("price"), avgWeight: avg("weight"),
      maxHP: Math.max(...filtered.map(x => x.hp)), minPrice: Math.min(...filtered.map(x => x.price)),
      maxTorque: Math.max(...filtered.map(x => x.torque)), avgCC: avg("engineCC"),
    };
  }, [filtered]);

  return (
    <div style={{minHeight:"100vh",background:"#0a0a0a",color:"#eee",fontFamily:"'Outfit',system-ui,sans-serif"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        ::-webkit-scrollbar{width:5px;height:5px}::-webkit-scrollbar-track{background:#0a0a0a}::-webkit-scrollbar-thumb{background:#333;border-radius:3px}
        body{background:#0a0a0a}
        .card-enter{opacity:0;transform:translateY(20px);animation:cardIn .5s ease forwards}
        @keyframes cardIn{to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        .stat-bar{height:4px;background:#222;border-radius:2px;overflow:hidden}
        .stat-bar-fill{height:100%;border-radius:2px;transition:width .6s ease}
        img{display:block}
        button{cursor:pointer}
        .bike-img{width:100%;height:260px;object-fit:cover;background:#111;transition:transform .5s ease}
        .bike-card:hover .bike-img{transform:scale(1.03)}
        .bike-card{transition:all .4s ease,backdrop-filter .4s ease}
        .bike-card:hover{box-shadow:0 24px 60px rgba(0,0,0,.6)}
        .tbl-row:hover{background:#161616!important}
        .sort-btn:hover{color:#fff!important}
      `}</style>

      {/* ─── NAV BAR ─── */}
      <nav style={{position:"sticky",top:0,zIndex:100,background:"rgba(10,10,10,.94)",backdropFilter:"blur(16px)",borderBottom:"1px solid #1a1a1a"}}>
        <div style={{maxWidth:1440,margin:"0 auto",padding:"0 24px",display:"flex",alignItems:"center",justifyContent:"space-between",height:56}}>
          <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.3rem",letterSpacing:".14em",color:"#fff",cursor:"pointer"}} onClick={()=>{setPage("showcase");setBrandFilter("All");setStyleFilter("All")}}>MOTORCYCLE LINEUP</div>
          <div style={{display:"flex",gap:0}}>
            {["showcase","stats"].map(p=>(
              <button key={p} onClick={()=>setPage(p)} style={{
                background:"none",border:"none",color:page===p?"#fff":"#555",fontFamily:"'Outfit'",fontSize:".72rem",fontWeight:600,
                letterSpacing:".12em",textTransform:"uppercase",padding:"8px 20px",position:"relative",transition:"color .3s"
              }}>
                {p==="showcase"?"Showcase":"Stats & Compare"}
                {page===p && <span style={{position:"absolute",bottom:0,left:"50%",transform:"translateX(-50%)",width:"50%",height:2,background:"#fff",borderRadius:1}}/>}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {page === "showcase" ? (
        <ShowcasePage bikes={filtered} brandFilter={brandFilter} setBrandFilter={setBrandFilter} styleFilter={styleFilter} setStyleFilter={setStyleFilter} search={search} setSearch={setSearch} />
      ) : (
        <StatsPage bikes={filtered} allBikes={BIKES} brandFilter={brandFilter} setBrandFilter={setBrandFilter} styleFilter={styleFilter} setStyleFilter={setStyleFilter} search={search} setSearch={setSearch} sortBy={sortBy} sortDir={sortDir} toggleSort={toggleSort} stats={stats} expandedId={expandedId} setExpandedId={setExpandedId} />
      )}

      <footer style={{borderTop:"1px solid #1a1a1a",padding:"32px 24px",textAlign:"center",color:"#333",fontSize:".7rem",letterSpacing:".05em"}}>
        Motorcycle Lineup — 2025/2026 Showcase · All specs & prices from manufacturer websites · MSRP excludes destination, taxes & dealer fees
      </footer>
    </div>
  );
}

// ─── BRAND BACKGROUNDS ───
const BRAND_BG = {
  "Indian": "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1600&q=60&fit=crop",
  "Harley-Davidson": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1600&q=60&fit=crop",
  "Triumph": "https://images.unsplash.com/photo-1547549082-6bc09f2049ae?w=1600&q=60&fit=crop",
  "Honda": "https://images.unsplash.com/photo-1633789242441-8a4206b77340?w=1600&q=60&fit=crop",
  "Kawasaki": "https://images.unsplash.com/photo-1622547748225-3fc4abd2cde0?w=1600&q=60&fit=crop",
};

const BRAND_TAGLINES = {
  "Indian": "America's First Motorcycle Company · Est. 1901",
  "Harley-Davidson": "Milwaukee Iron · Est. 1903",
  "Triumph": "Hinckley, England · Est. 1902",
  "Honda": "The Power of Dreams · Est. 1948",
  "Kawasaki": "Let the Good Times Roll · Est. 1966",
};

// ─── SHOWCASE PAGE ───
function ShowcasePage({ bikes, brandFilter, setBrandFilter, styleFilter, setStyleFilter, search, setSearch }) {
  const grouped = useMemo(() => {
    const m = {};
    bikes.forEach(b => { (m[b.brand] = m[b.brand] || []).push(b); });
    return m;
  }, [bikes]);

  const activeBrand = brandFilter !== "All" ? brandFilter : null;
  const bgImage = activeBrand ? BRAND_BG[activeBrand] : null;
  const brandColor = activeBrand ? BRAND_COLORS[activeBrand] : null;

  return (
    <div style={{position:"relative",minHeight:"100vh"}}>
      {/* ── BRAND BACKGROUND IMAGE ── */}
      {BRANDS.filter(b=>b!=="All").map(brand => (
        <div key={brand} style={{
          position:"fixed",inset:0,zIndex:0,
          backgroundImage:`url(${BRAND_BG[brand]})`,
          backgroundSize:"cover",backgroundPosition:"center",
          opacity: activeBrand === brand ? 0.07 : 0,
          transition:"opacity .8s ease",
          pointerEvents:"none",
        }} />
      ))}
      {/* Color wash overlay for active brand */}
      <div style={{
        position:"fixed",inset:0,zIndex:0,
        background: activeBrand 
          ? `radial-gradient(ellipse at 50% 0%, ${brandColor}18 0%, transparent 60%), linear-gradient(180deg, ${brandColor}0a 0%, #0a0a0a 40%)`
          : "none",
        opacity: activeBrand ? 1 : 0,
        transition:"opacity .6s ease",
        pointerEvents:"none",
      }} />
      {/* Vignette overlay to keep cards readable */}
      <div style={{
        position:"fixed",inset:0,zIndex:0,
        background:"radial-gradient(ellipse at center, transparent 20%, #0a0a0a 80%)",
        pointerEvents:"none",
      }} />

      {/* ── CONTENT ── */}
      <div style={{position:"relative",zIndex:1}}>
        {/* BRAND HERO BANNER (when a brand is selected) */}
        {activeBrand && (
          <div style={{
            maxWidth:1440,margin:"0 auto",padding:"40px 24px 0",
            animation:"slideUp .5s ease both",
          }}>
            <div style={{
              display:"flex",alignItems:"center",gap:16,marginBottom:8,
            }}>
              <div style={{width:48,height:3,background:brandColor,borderRadius:2}} />
              <span style={{
                fontFamily:"'Bebas Neue'",fontSize:"clamp(2.5rem,6vw,4.5rem)",
                letterSpacing:".04em",lineHeight:1,
                background:`linear-gradient(135deg, #fff 60%, ${brandColor})`,
                WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              }}>{activeBrand}</span>
            </div>
            <p style={{
              fontSize:".8rem",color:"#555",fontWeight:300,letterSpacing:".08em",
              marginLeft:64,marginBottom:8,
            }}>{BRAND_TAGLINES[activeBrand]}</p>
          </div>
        )}

        {/* SEARCH + FILTERS BAR */}
        <div style={{maxWidth:1440,margin:"0 auto",padding: activeBrand ? "20px 24px 16px" : "24px 24px 16px"}}>
          {/* Search row */}
          <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20,animation:"fadeIn .5s ease both"}}>
            <div style={{position:"relative",flex:1,maxWidth:480}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}}>
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search bikes, brands, styles..."
                style={{width:"100%",background: activeBrand ? "rgba(19,19,19,.85)" : "#131313",
                  border:`1px solid ${activeBrand ? brandColor+"33" : "#1e1e1e"}`,borderRadius:8,padding:"12px 16px 12px 42px",
                  color:"#ccc",fontSize:".88rem",fontFamily:"'Outfit'",outline:"none",transition:"all .4s",
                  backdropFilter: activeBrand ? "blur(12px)" : "none",
                }} 
                onFocus={e=>e.target.style.borderColor= activeBrand ? brandColor+"66" : "#333"} 
                onBlur={e=>e.target.style.borderColor= activeBrand ? brandColor+"33" : "#1e1e1e"} />
            </div>
            <div style={{fontSize:".72rem",color:"#444",letterSpacing:".06em",whiteSpace:"nowrap"}}>
              <span style={{fontFamily:"'Bebas Neue'",fontSize:"1.1rem",color: activeBrand ? brandColor : "#666",marginRight:4,transition:"color .4s"}}>{bikes.length}</span> bikes
            </div>
          </div>
          {/* Brand pills */}
          <div style={{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"}}>
          {BRANDS.map(b=>(
            <button key={b} onClick={()=>setBrandFilter(b)} style={{
              background:brandFilter===b?(BRAND_COLORS[b]||"#fff"):"rgba(10,10,10,.6)",
              color:brandFilter===b?(b==="Kawasaki"?"#000":"#fff"):"#555",
              border:`1px solid ${brandFilter===b?"transparent":"#222"}`,borderRadius:4,padding:"6px 16px",
              fontSize:".72rem",fontWeight:600,letterSpacing:".08em",textTransform:"uppercase",fontFamily:"'Outfit'",transition:"all .3s",
              backdropFilter:"blur(8px)",
            }}>{b}</button>
          ))}
          </div>
        </div>

        {/* BRAND SECTIONS */}
        {Object.entries(grouped).map(([brand, bks]) => (
          <section key={brand} style={{maxWidth:1440,margin:"0 auto",padding:"40px 24px 24px"}}>
            {/* Only show brand header when showing all brands */}
            {!activeBrand && (
              <div style={{display:"flex",alignItems:"flex-end",gap:16,marginBottom:24,paddingBottom:16,borderBottom:"1px solid #1a1a1a"}}>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <span style={{display:"inline-block",width:32,height:3,background:BRAND_COLORS[brand]||"#fff",borderRadius:2}} />
                    <span style={{fontFamily:"'Bebas Neue'",fontSize:"clamp(1.8rem,4vw,2.8rem)",letterSpacing:".04em"}}>{brand}</span>
                  </div>
                </div>
              </div>
            )}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:16}}>
              {bks.map((bike,i) => <BikeCard key={bike.id} bike={bike} delay={i*80} brandActive={!!activeBrand} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function BikeCard({ bike, delay, brandActive }) {
  const [imgErr, setImgErr] = useState(false);
  const fallback = "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=80";
  const bc = BRAND_COLORS[bike.brand];
  return (
    <div className="bike-card card-enter" style={{
      background: brandActive ? "rgba(19,19,19,.82)" : "#131313",
      border: `1px solid ${brandActive ? bc+"22" : "#1a1a1a"}`,
      borderRadius:10,overflow:"hidden",transition:"all .4s",animationDelay:`${delay}ms`,
      backdropFilter: brandActive ? "blur(16px) saturate(1.2)" : "none",
      WebkitBackdropFilter: brandActive ? "blur(16px) saturate(1.2)" : "none",
    }}>
      <div style={{position:"relative",overflow:"hidden",background:"#0d0d0d"}}>
        <img className="bike-img" src={imgErr?fallback:bike.img} alt={bike.model} onError={()=>setImgErr(true)} loading="lazy"
          style={{opacity:imgErr?.6:.85}} />
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(10,10,10,.85) 0%,transparent 50%)",zIndex:1}} />
        <span style={{position:"absolute",top:8,left:8,zIndex:2,fontSize:".58rem",fontWeight:600,letterSpacing:".14em",textTransform:"uppercase",
          padding:"3px 8px",borderRadius:3,background:"rgba(0,0,0,.6)",border:"1px solid rgba(255,255,255,.06)",backdropFilter:"blur(8px)"}}>{bike.style}</span>
        {bike.year===2026 && bike.model.includes("RT") && <span style={{position:"absolute",top:8,right:8,zIndex:2,fontSize:".55rem",fontWeight:700,
          letterSpacing:".1em",padding:"3px 8px",borderRadius:3,background:BRAND_COLORS[bike.brand],color:"#fff"}}>NEW</span>}
      </div>
      <div style={{padding:"16px 18px"}}>
        <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.4rem",letterSpacing:".03em",lineHeight:1.1}}>{bike.model}</div>
        <div style={{fontSize:".65rem",color:"#444",letterSpacing:".08em",margin:"3px 0 10px"}}>{bike.year} · {bike.brand}</div>
        <p style={{fontSize:".78rem",color:"#777",fontWeight:300,lineHeight:1.6,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{bike.desc}</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:4,marginTop:12,paddingTop:10,borderTop:"1px solid #1a1a1a"}}>
          {[["hp","HP","Power"],["torque","ft-lb","Torque"],["engineCC","cc","Engine"]].map(([k,u,l])=>(
            <div key={k} style={{textAlign:"center"}}>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.1rem",letterSpacing:".02em"}}>{bike[k]}<span style={{fontSize:".6rem",color:"#555"}}>{u}</span></div>
              <div style={{fontSize:".5rem",color:"#444",textTransform:"uppercase",letterSpacing:".12em"}}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:12,paddingTop:10,borderTop:"1px solid #1a1a1a"}}>
          <div>
            <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.15rem",letterSpacing:".02em"}}>{bike.msrp}</div>
            <div style={{fontSize:".5rem",color:"#444",textTransform:"uppercase",letterSpacing:".1em"}}>Starting MSRP</div>
          </div>
          <a href={bike.link} target="_blank" rel="noopener noreferrer" style={{fontSize:".6rem",fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",
            padding:"5px 12px",border:"1px solid #2a2a2a",borderRadius:3,color:"#555",transition:"all .3s"}}>Details →</a>
        </div>
      </div>
    </div>
  );
}

// ─── STATS PAGE ───
function StatsPage({ bikes, allBikes, brandFilter, setBrandFilter, styleFilter, setStyleFilter, search, setSearch, sortBy, sortDir, toggleSort, stats, expandedId, setExpandedId }) {
  const maxHP = Math.max(...allBikes.map(x=>x.hp));
  const maxTorque = Math.max(...allBikes.map(x=>x.torque));
  const maxPrice = Math.max(...allBikes.map(x=>x.price));
  const maxWeight = Math.max(...allBikes.map(x=>x.weight));
  const maxCC = Math.max(...allBikes.map(x=>x.engineCC));

  const cols = [
    {key:"brand",label:"Brand",w:130},{key:"model",label:"Model",w:170},{key:"style",label:"Style",w:130},
    {key:"engineCC",label:"CC",w:70},{key:"hp",label:"HP",w:60},{key:"torque",label:"Torque",w:70},
    {key:"weight",label:"Weight",w:70},{key:"seat",label:"Seat",w:60},{key:"fuel",label:"Fuel",w:55},
    {key:"price",label:"Price",w:85},
  ];

  return (
    <div style={{maxWidth:1440,margin:"0 auto",padding:"40px 24px"}}>
      <div style={{animation:"slideUp .6s ease both"}}>
        <h2 style={{fontFamily:"'Bebas Neue'",fontSize:"clamp(2rem,5vw,3.5rem)",letterSpacing:".04em"}}>Stats & Compare</h2>
        <p style={{fontSize:".85rem",color:"#555",fontWeight:300,marginBottom:32}}>Every spec, sortable by any column. Click a row to expand full details.</p>
      </div>

      {/* STAT SUMMARY CARDS */}
      {stats && (
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:12,marginBottom:32,animation:"slideUp .6s ease .1s both"}}>
          {[
            {label:"Models",val:stats.count,color:"#fff"},
            {label:"Avg HP",val:stats.avgHP,color:"#f26522"},
            {label:"Max HP",val:stats.maxHP,color:"#c41e3a"},
            {label:"Avg Torque",val:`${stats.avgTorque} ft-lb`,color:"#1a73e8"},
            {label:"Max Torque",val:`${stats.maxTorque} ft-lb`,color:"#1a73e8"},
            {label:"Avg Price",val:`$${formatNum(stats.avgPrice)}`,color:"#6bba1e"},
            {label:"Lowest",val:`$${formatNum(stats.minPrice)}`,color:"#6bba1e"},
            {label:"Avg CC",val:`${stats.avgCC}cc`,color:"#888"},
          ].map((s,i)=>(
            <div key={i} style={{background:"#131313",border:"1px solid #1a1a1a",borderRadius:8,padding:"16px 18px"}}>
              <div style={{fontSize:".55rem",color:"#444",textTransform:"uppercase",letterSpacing:".14em",marginBottom:4}}>{s.label}</div>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.5rem",color:s.color,letterSpacing:".02em"}}>{s.val}</div>
            </div>
          ))}
        </div>
      )}

      {/* FILTERS */}
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:20,alignItems:"center"}}>
        <span style={{fontSize:".65rem",color:"#444",letterSpacing:".12em",textTransform:"uppercase",marginRight:8}}>Filter:</span>
        {BRANDS.map(b=>(
          <button key={b} onClick={()=>setBrandFilter(b)} style={{
            background:brandFilter===b?(BRAND_COLORS[b]||"#fff"):"transparent",
            color:brandFilter===b?(b==="Kawasaki"?"#000":"#fff"):"#555",
            border:`1px solid ${brandFilter===b?"transparent":"#222"}`,borderRadius:3,padding:"4px 12px",
            fontSize:".65rem",fontWeight:600,letterSpacing:".06em",textTransform:"uppercase",fontFamily:"'Outfit'",transition:"all .3s"
          }}>{b}</button>
        ))}
        <div style={{width:1,height:20,background:"#222",margin:"0 8px"}} />
        <select value={styleFilter} onChange={e=>setStyleFilter(e.target.value)}
          style={{background:"#141414",border:"1px solid #222",borderRadius:3,padding:"5px 10px",color:"#888",fontSize:".7rem",fontFamily:"'Outfit'",outline:"none"}}>
          {STYLES.map(s=><option key={s} value={s}>{s}</option>)}
        </select>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..."
          style={{background:"#141414",border:"1px solid #222",borderRadius:3,padding:"5px 12px",color:"#aaa",fontSize:".75rem",width:160,outline:"none",fontFamily:"'Outfit'",marginLeft:"auto"}} />
      </div>

      {/* DATA TABLE */}
      <div style={{overflowX:"auto",border:"1px solid #1a1a1a",borderRadius:8,background:"#111"}}>
        <table style={{width:"100%",borderCollapse:"collapse",minWidth:1000}}>
          <thead>
            <tr>{cols.map(c=>(
              <th key={c.key} className="sort-btn" onClick={()=>toggleSort(c.key)} style={{
                padding:"10px 12px",textAlign:"left",fontSize:".6rem",textTransform:"uppercase",letterSpacing:".12em",
                color:sortBy===c.key?"#fff":"#555",fontWeight:500,borderBottom:"1px solid #1a1a1a",cursor:"pointer",
                whiteSpace:"nowrap",width:c.w,transition:"color .2s",userSelect:"none"
              }}>
                {c.label} {sortBy===c.key?(sortDir==="asc"?"↑":"↓"):""}
              </th>
            ))}</tr>
          </thead>
          <tbody>
            {bikes.map((b,i)=>(
              <>
                <tr key={b.id} className="tbl-row" onClick={()=>setExpandedId(expandedId===b.id?null:b.id)}
                  style={{cursor:"pointer",borderBottom:"1px solid #1a1a1a",transition:"background .2s",animationDelay:`${i*30}ms`}}>
                  <td style={{padding:"10px 12px",fontSize:".78rem",fontWeight:500,whiteSpace:"nowrap"}}>
                    <span style={{display:"inline-block",width:6,height:6,borderRadius:"50%",background:BRAND_COLORS[b.brand],marginRight:8,verticalAlign:"middle"}} />
                    {b.brand}
                  </td>
                  <td style={{padding:"10px 12px",fontSize:".78rem",fontWeight:600}}>{b.model}</td>
                  <td style={{padding:"10px 12px",fontSize:".72rem",color:"#666"}}>{b.style}</td>
                  <td style={{padding:"10px 12px",fontSize:".78rem",fontFamily:"'Bebas Neue'",letterSpacing:".02em"}}>{formatNum(b.engineCC)}</td>
                  <td style={{padding:"10px 12px"}}>
                    <div style={{fontSize:".78rem",fontFamily:"'Bebas Neue'",letterSpacing:".02em"}}>{b.hp}</div>
                    <div className="stat-bar" style={{width:60,marginTop:2}}><div className="stat-bar-fill" style={{width:`${(b.hp/maxHP)*100}%`,background:BRAND_COLORS[b.brand]}} /></div>
                  </td>
                  <td style={{padding:"10px 12px"}}>
                    <div style={{fontSize:".78rem",fontFamily:"'Bebas Neue'",letterSpacing:".02em"}}>{b.torque}</div>
                    <div className="stat-bar" style={{width:60,marginTop:2}}><div className="stat-bar-fill" style={{width:`${(b.torque/maxTorque)*100}%`,background:BRAND_COLORS[b.brand]}} /></div>
                  </td>
                  <td style={{padding:"10px 12px",fontSize:".78rem",color:"#888"}}>{b.weight} lb</td>
                  <td style={{padding:"10px 12px",fontSize:".78rem",color:"#888"}}>{b.seat}"</td>
                  <td style={{padding:"10px 12px",fontSize:".78rem",color:"#888"}}>{b.fuel}g</td>
                  <td style={{padding:"10px 12px",fontSize:".82rem",fontFamily:"'Bebas Neue'",letterSpacing:".02em"}}>${formatNum(b.price)}</td>
                </tr>
                {expandedId===b.id && (
                  <tr key={`${b.id}-exp`}>
                    <td colSpan={10} style={{padding:0,background:"#0d0d0d",borderBottom:"1px solid #1a1a1a"}}>
                      <div style={{padding:"20px 24px",display:"grid",gridTemplateColumns:"260px 1fr",gap:24,animation:"fadeIn .3s ease"}}>
                        <div>
                          <img src={b.img} alt={b.model} style={{width:"100%",height:180,objectFit:"cover",borderRadius:6,background:"#111"}}
                            onError={e=>{e.target.src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400&q=80"}} />
                        </div>
                        <div>
                          <div style={{fontFamily:"'Bebas Neue'",fontSize:"1.6rem",letterSpacing:".03em"}}>{b.year} {b.brand} {b.model}</div>
                          <p style={{fontSize:".8rem",color:"#777",fontWeight:300,margin:"6px 0 16px",lineHeight:1.6}}>{b.desc}</p>
                          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:8}}>
                            {[
                              ["Engine",b.engine],["Displacement",`${formatNum(b.engineCC)}cc`],["Horsepower",`${b.hp} hp`],["Torque",`${b.torque} ft-lb`],
                              ["Weight",`${b.weight} lbs`],["Seat Height",`${b.seat}"`],["Fuel Capacity",`${b.fuel} gal`],["Transmission",b.trans],
                              ["Cooling",b.cooling],["Display",b.display],["ABS",b.abs?"Yes":"No"],["Ride Modes",b.rideModes?"Yes":"No"],
                              ["Cruise Control",b.cruise?"Yes":"No"],["Traction Control",b.traction?"Yes":"No"],["Fairing",b.faired?"Yes":"No"],
                            ].map(([l,v])=>(
                              <div key={l} style={{background:"#131313",border:"1px solid #1a1a1a",borderRadius:4,padding:"8px 10px"}}>
                                <div style={{fontSize:".5rem",color:"#444",textTransform:"uppercase",letterSpacing:".12em"}}>{l}</div>
                                <div style={{fontSize:".8rem",fontWeight:500,marginTop:2,color:v==="Yes"?BRAND_COLORS[b.brand]:v==="No"?"#444":"#ccc"}}>{v}</div>
                              </div>
                            ))}
                          </div>
                          <a href={b.link} target="_blank" rel="noopener noreferrer" style={{
                            display:"inline-block",marginTop:16,fontSize:".65rem",fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",
                            padding:"6px 16px",border:`1px solid ${BRAND_COLORS[b.brand]}`,borderRadius:4,color:BRAND_COLORS[b.brand],transition:"all .3s"
                          }}>View on {b.brand} →</a>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      {bikes.length===0 && <div style={{textAlign:"center",padding:60,color:"#333",fontSize:".9rem"}}>No bikes match your filters.</div>}
    </div>
  );
}
