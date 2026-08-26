"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

type Recipe = { id: string; title: string; description: string; time: string; difficulty: string; category: string; ingredients: string[]; sourceTitle: string; sourceUrl: string };

const recipes: Recipe[] = [
  { id: "series-day-01", title: "제육볶음", description: "목전지에 양파, 대파, 양배추를 넣고 만능 양념장으로 볶는 1일차 메뉴.", time: "Short", difficulty: "Review", category: "DAY 01 · 제육", ingredients: ["돼지고기 목전지", "양파", "대파", "양배추", "소금", "만능 양념장"], sourceTitle: "2달 동안 30만 원으로 버티기 1일차", sourceUrl: "https://www.youtube.com/shorts/i-VSGX3dsxY" },
  { id: "series-day-02", title: "기사식당 간장 불백", description: "250g 돼지고기를 간장 베이스 양념과 대파로 볶아내는 2일차 불백.", time: "Short", difficulty: "Review", category: "DAY 02 · 불백", ingredients: ["돼지고기", "설탕", "미림", "후추", "간장", "물엿", "다진 마늘", "불소스", "참치액", "대파", "참기름", "깨"], sourceTitle: "2달 동안 30만 원으로 버티기 2일차", sourceUrl: "https://www.youtube.com/shorts/tHehglWwmWE" },
  { id: "series-day-03", title: "돼지고기 된장찌개", description: "돼지고기 기름에 된장과 고추장을 볶아 두부와 채소를 넣는 가성비 찌개.", time: "Short", difficulty: "Review", category: "DAY 03 · 찌개", ingredients: ["돼지고기", "다진 마늘", "된장", "고추장", "물", "대파", "양파", "고춧가루", "액젓 또는 국간장", "연두", "두부"], sourceTitle: "2달 동안 30만 원으로 버티기 3일차", sourceUrl: "https://www.youtube.com/shorts/MeN_acz8VlI" },
  { id: "series-day-04", title: "애호박 고기국밥", description: "남은 된장찌개와 목전지, 애호박을 이어 쓰는 얼큰한 국밥.", time: "Short", difficulty: "Review", category: "DAY 04 · 국밥", ingredients: ["남은 된장찌개", "돼지고기 목전지", "대파", "다진 마늘", "고춧가루", "고추장", "양파", "멸치 액젓", "다시다", "애호박", "청양고추", "밥", "소금", "후추"], sourceTitle: "2달 동안 30만 원으로 버티기 4일차", sourceUrl: "https://www.youtube.com/shorts/yxiP4oVuSkA" },
  { id: "series-day-05", title: "초간단 오징어불고기", description: "채소를 센 불에 볶고 데친 오징어와 만능 양념장을 넣는 5일차 볶음.", time: "Short", difficulty: "Review", category: "DAY 05 · 오징어", ingredients: ["오징어", "양파", "양배추", "대파", "청양고추", "식용유", "만능 양념장", "다진 마늘", "참기름", "깨"], sourceTitle: "2달 동안 30만 원으로 버티기 5일차", sourceUrl: "https://www.youtube.com/shorts/l9SbShPhWmI" },
  { id: "series-day-06", title: "상추 비빔국수", description: "만능 양념장에 소면과 남은 상추를 버무리는 6일차 한 그릇.", time: "Short", difficulty: "Review", category: "DAY 06 · 국수", ingredients: ["소면", "만능 양념장", "다진 마늘", "식초", "참기름", "깨", "물", "상추", "오이", "깻잎", "양파", "콩나물"], sourceTitle: "2달 동안 30만 원으로 버티기 6일차", sourceUrl: "https://www.youtube.com/shorts/HhkZnLq_-zs" },
  { id: "series-day-07", title: "돼지고기 김치찜", description: "앞다리살을 삶아 육수를 만들고 김치와 만능 양념장으로 푹 익히는 7일차 메뉴.", time: "Short", difficulty: "Review", category: "DAY 07 · 김치찜", ingredients: ["돼지고기 앞다리살", "김치", "김치 국물", "다진 마늘", "만능 양념장", "양파", "물 또는 육수", "참기름"], sourceTitle: "2달 동안 30만 원으로 버티기 7일차", sourceUrl: "https://www.youtube.com/shorts/EoUlzGZCFH0" },
  { id: "series-day-08", title: "오징어 초무침 소면", description: "남은 오징어와 소면, 미나리와 채소를 초무침 양념에 버무리는 8일차 메뉴.", time: "Short", difficulty: "Review", category: "DAY 08 · 무침", ingredients: ["오징어", "소면", "미나리", "깻잎", "상추", "채소", "초무침 양념장"], sourceTitle: "2달 동안 30만 원으로 버티기 8일차", sourceUrl: "https://www.youtube.com/shorts/GKT16YlJVgY" },
  { id: "series-day-09", title: "김치말이국수", description: "소면에 김치 국물과 냉면 육수를 붓고 김치, 계란, 김가루를 올리는 여름 국수.", time: "Short", difficulty: "Review", category: "DAY 09 · 국수", ingredients: ["소면", "계란", "김치", "김치 국물", "설탕", "참기름", "냉면 육수", "김가루", "깨"], sourceTitle: "2달 동안 30만 원으로 버티기 9일차", sourceUrl: "https://www.youtube.com/shorts/N2BhP9DRRfQ" },
  { id: "series-day-10", title: "순두부찌개", description: "순두부, 양파, 애호박과 볶은 고기로 완성하는 초보자용 찌개.", time: "Short", difficulty: "Review", category: "DAY 10 · 찌개", ingredients: ["순두부", "양파", "애호박", "돼지고기", "찌개 양념"], sourceTitle: "2달 동안 30만 원으로 버티기 10일차", sourceUrl: "https://www.youtube.com/shorts/PKIjnQ6Cn7c" },
  { id: "series-day-11", title: "닭다리살 스테이크 덮밥", description: "구운 닭다리살과 졸인 양파를 밥 위에 올리는 11일차 덮밥.", time: "Short", difficulty: "Review", category: "DAY 11 · 덮밥", ingredients: ["닭다리살", "양파", "대파", "소금", "후추", "진간장", "미림", "설탕", "깨", "밥"], sourceTitle: "2달 동안 30만 원으로 버티기 11일차", sourceUrl: "https://www.youtube.com/shorts/VldMlcrKkGo" },
  { id: "series-day-12", title: "짬뽕", description: "돼지고기와 오징어, 채소를 볶아 중화면에 부어 먹는 12일차 짬뽕.", time: "Short", difficulty: "Review", category: "DAY 12 · 면", ingredients: ["돼지고기 목전지", "오징어", "대파", "양파", "양배추", "애호박", "청양고추", "밀가루", "소금", "후추", "미원", "굴소스", "다진 마늘", "식용유", "고춧가루", "중화면", "밥"], sourceTitle: "2달 동안 30만 원으로 버티기 12일차", sourceUrl: "https://www.youtube.com/shorts/iWI-Mwl4LTw" },
  { id: "series-day-13", title: "순살 닭도리탕", description: "닭다리살과 감자를 만능 양념장으로 졸여 만드는 13일차 닭도리탕.", time: "Short", difficulty: "Review", category: "DAY 13 · 닭요리", ingredients: ["닭다리살", "감자", "대파", "양파", "청양고추", "소금", "후추", "만능 양념장", "깨", "김가루", "참기름", "밥"], sourceTitle: "2달 동안 30만 원으로 버티기 13일차", sourceUrl: "https://www.youtube.com/shorts/1gXIDNU31tc" },
  { id: "series-day-14", title: "유린기", description: "전분을 입혀 구운 닭다리살에 새콤한 간장 소스를 곁들이는 14일차 메뉴.", time: "Short", difficulty: "Review", category: "DAY 14 · 닭요리", ingredients: ["닭다리살", "양상추", "대파", "다진 마늘", "청양고추", "홍고추", "소금", "후추", "전분가루", "식용유", "양조간장", "식초", "설탕", "참기름"], sourceTitle: "2달 동안 30만 원으로 버티기 14일차(유린기)", sourceUrl: "https://www.youtube.com/shorts/-0SKxDPOsGo" },
  { id: "series-day-15", title: "닭곰탕", description: "닭다리살과 무, 양파를 끓여 밥과 함께 먹는 15일차 보양 국물.", time: "Short", difficulty: "Review", category: "DAY 15 · 국물", ingredients: ["닭다리살", "무", "대파", "양파", "다진 마늘", "소금", "후추", "치킨스톡", "밥", "김치"], sourceTitle: "2달 동안 30만 원으로 버티기 15일차(닭곰탕)", sourceUrl: "https://www.youtube.com/shorts/MyoYxhhaqrs" },
  { id: "series-day-16", title: "양상추 볶음 덮밥", description: "새송이버섯을 졸인 소스와 데친 양상추를 밥에 올리는 16일차 덮밥.", time: "Short", difficulty: "Review", category: "DAY 16 · 덮밥", ingredients: ["양상추", "새송이 버섯", "설탕", "굴소스", "미림", "진간장", "참치액", "감자전분", "깨", "밥"], sourceTitle: "2달 동안 30만 원으로 버티기 16일차", sourceUrl: "https://www.youtube.com/shorts/30topjAoCTY" },
  { id: "series-day-17", title: "토마토 파스타", description: "토마토소스와 치킨스톡으로 간단하게 완성하는 17일차 밀프렙 파스타.", time: "Short", difficulty: "Review", category: "DAY 17 · 파스타", ingredients: ["파스타면", "토마토소스", "소금", "올리브오일", "치킨스톡"], sourceTitle: "2달 동안 30만 원으로 버티기 17일차", sourceUrl: "https://www.youtube.com/shorts/1FXXxMEN5XA" },
  { id: "series-day-18", title: "고추장찌개", description: "고기와 채소를 먼저 볶아 깊은 맛을 낸 18일차 고추장찌개.", time: "Short", difficulty: "Review", category: "DAY 18 · 찌개", ingredients: ["돼지고기 앞다리살", "감자", "양파", "애호박", "새송이 버섯", "대파", "청양고추", "홍고추", "다진 마늘", "소금", "식용유", "고추장", "고춧가루", "국간장", "멸치액젓", "멸치다시다", "밥"], sourceTitle: "2달 동안 30만 원으로 버티기 18일차", sourceUrl: "https://www.youtube.com/shorts/bix160NLSgg" },
  { id: "series-day-19", title: "돼지감자조림", description: "돼지고기와 감자를 간장 양념에 졸여 밥과 먹는 19일차 반찬.", time: "Short", difficulty: "Review", category: "DAY 19 · 조림", ingredients: ["돼지고기 앞다리살", "감자", "양파", "청양고추", "다진 마늘", "식용유", "굴소스", "설탕", "소금", "소고기다시다", "진간장", "미림", "참기름", "깨", "후추", "김가루", "밥"], sourceTitle: "2달 동안 30만 원으로 버티기 19일차", sourceUrl: "https://www.youtube.com/shorts/VlgW-WZSSBY" },
  { id: "series-day-20", title: "돈테키", description: "감자전분을 입힌 목전지를 달콤짭짤한 소스에 졸이는 20일차 메뉴.", time: "Short", difficulty: "Review", category: "DAY 20 · 돼지고기", ingredients: ["돼지고기 목전지", "양배추", "식용유", "감자전분", "소금", "후추", "다진 마늘", "굴소스", "설탕", "진간장", "돈까스소스", "밥"], sourceTitle: "2달 동안 30만 원으로 버티기 20일차", sourceUrl: "https://www.youtube.com/shorts/sliRNzz5LNw" },
];

const initialPantry: string[] = [];
const allIngredients = Array.from(new Set(recipes.flatMap((recipe) => recipe.ingredients))).sort((a, b) => a.localeCompare(b, "ko"));
const recipeSourceOrder = new Map(recipes.map((recipe, index) => [recipe.id, index]));
function matchesFor(recipe: Recipe, pantry: string[]) { return { owned: recipe.ingredients.filter((item) => pantry.includes(item)), missing: recipe.ingredients.filter((item) => !pantry.includes(item)) }; }
function youtubeThumbnail(url: string) { const match = url.match(/(?:v=|shorts\/)([^?&/]+)/); return match ? `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg` : ""; }

export default function Home() {
  const [pantry, setPantry] = useState<string[]>(initialPantry);
  const [ingredientInput, setIngredientInput] = useState("");
  const [ingredientError, setIngredientError] = useState("");
  const [activeFilter, setActiveFilter] = useState("전체");
  const [compactView, setCompactView] = useState(false);
  const [activeTab, setActiveTab] = useState<"cookbook" | "pipeline" | "about">("cookbook");
  const [pipelineRefresh, setPipelineRefresh] = useState(0);
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [showChannel, setShowChannel] = useState(false);
  const [pantryOpen, setPantryOpen] = useState(false);
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const [ingredientSearchOpen, setIngredientSearchOpen] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(0);
  const [pantryRevision, setPantryRevision] = useState(0);
  const pantryChipRef = useRef<HTMLSpanElement>(null);
  const pantryMeasureRef = useRef<HTMLSpanElement>(null);
  const recipeGridRef = useRef<HTMLDivElement>(null);
  const previousRecipeRects = useRef(new Map<string, DOMRect>());
  const previousRecipeOrder = useRef<string[]>([]);
  const pendingRecipeChange = useRef<{ recipeId: string; rects: Map<string, DOMRect>; order: string[] } | null>(null);
  const [visiblePantryCount, setVisiblePantryCount] = useState(4);

  useEffect(() => { const version = window.localStorage.getItem("cooktube-content-version"); if (version !== "cooktube-series-v2") { setPantry(initialPantry); setSaved([]); window.localStorage.setItem("cooktube-content-version", "cooktube-series-v2"); return; } const stored = window.localStorage.getItem("cooktube-pantry"); const storedSaved = window.localStorage.getItem("cooktube-saved"); if (stored) setPantry(JSON.parse(stored)); if (storedSaved) setSaved(JSON.parse(storedSaved)); if (window.innerWidth > 650) setPantryOpen(true); }, []);
  useEffect(() => { window.localStorage.setItem("cooktube-pantry", JSON.stringify(pantry)); window.localStorage.setItem("cooktube-saved", JSON.stringify(saved)); }, [pantry, saved]);
  useEffect(() => {
    const updateVisiblePantry = () => {
      const viewport = pantryChipRef.current;
      const measure = pantryMeasureRef.current;
      if (!viewport || !measure) return;
      const available = viewport.clientWidth;
      const widths = Array.from(measure.children).map((child) => (child as HTMLElement).offsetWidth);
      let used = 0;
      let count = 0;
      widths.forEach((width, index) => {
        const gap = count ? 4 : 0;
        const moreReserve = index < widths.length - 1 ? 58 : 0;
        if (count === 0 || used + gap + width + moreReserve <= available) { used += gap + width; count += 1; }
      });
      setVisiblePantryCount(Math.max(1, count));
    };
    updateVisiblePantry();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(updateVisiblePantry);
    if (observer && pantryChipRef.current) observer.observe(pantryChipRef.current);
    return () => observer?.disconnect();
  }, [pantry]);

  const ingredientOptions = useMemo(() => { const unselected = allIngredients.filter((item) => !pantry.includes(item)); return [...pantry, ...unselected].slice(0, showAllIngredients ? allIngredients.length + pantry.length : 18); }, [pantry, showAllIngredients]);
  const ingredientMatches = useMemo(() => { const query = ingredientInput.trim().toLowerCase(); return allIngredients.filter((item) => !pantry.includes(item) && (!query || item.toLowerCase().includes(query))).slice(0, 8); }, [ingredientInput, pantry]);
  const matches = useMemo(() => recipes.map((recipe) => ({ recipe, ...matchesFor(recipe, pantry) })), [pantry]);
  const visibleRecipes = matches.filter(({ recipe }) => { const query = search.toLowerCase().trim(); const matchesSearch = !query || `${recipe.title} ${recipe.category} ${recipe.ingredients.join(" ")} ${recipe.sourceTitle}`.toLowerCase().includes(query); const matchesFilter = activeFilter === "전체" || (activeFilter === "즐겨찾기" && saved.includes(recipe.id)); return matchesSearch && matchesFilter; }).sort((a, b) => a.missing.length - b.missing.length || b.recipe.ingredients.length - a.recipe.ingredients.length || (recipeSourceOrder.get(a.recipe.id) ?? 0) - (recipeSourceOrder.get(b.recipe.id) ?? 0));
  const recipeOrderKey = visibleRecipes.map(({ recipe }) => recipe.id).join("|");

  useLayoutEffect(() => {
    const grid = recipeGridRef.current;
    if (!grid) return;
    const nodes = Array.from(grid.querySelectorAll<HTMLElement>("[data-recipe-id]"));
    const currentOrder = nodes.map((node) => node.dataset.recipeId ?? "");
    const nextRects = new Map(nodes.map((node) => [node.dataset.recipeId ?? "", node.getBoundingClientRect()]));
    const pending = pendingRecipeChange.current;
    const previous = pending?.rects ?? previousRecipeRects.current;
    const previousOrder = pending?.order ?? previousRecipeOrder.current;
    const isReorder = previous.size === nextRects.size && previousOrder.length === currentOrder.length && currentOrder.every((id) => previous.has(id));
    if (isReorder && nextRects.size > 1 && pending?.recipeId) {
      const changedCard = nextRects.has(pending.recipeId) && previous.has(pending.recipeId) && previousOrder.includes(pending.recipeId) ? pending.recipeId : null;
      let appliedScrollDelta = 0;
      if (changedCard) {
        const requestedScrollDelta = (nextRects.get(changedCard)?.top ?? 0) - (previous.get(changedCard)?.top ?? 0);
        const currentScroll = window.scrollY;
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const targetScroll = Math.min(maxScroll, Math.max(0, currentScroll + requestedScrollDelta));
        appliedScrollDelta = targetScroll - currentScroll;
        if (Math.abs(appliedScrollDelta) > 1) {
          const root = document.documentElement;
          const previousBehavior = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          window.scrollTo({ top: targetScroll, left: 0, behavior: "auto" });
          root.style.scrollBehavior = previousBehavior;
        }
      }
      const changedIndex = changedCard ? nodes.findIndex((node) => node.dataset.recipeId === changedCard) : -1;
      const movedNodes = nodes.map((node, index) => {
        const id = node.dataset.recipeId ?? "";
        const before = previous.get(id);
        const after = nextRects.get(id);
        if (!before || !after) return null;
        const previousIndex = previousOrder.indexOf(id);
        if (previousIndex === index) return null;
        const layoutDx = before.left - after.left;
        const layoutDy = before.top - after.top;
        return Math.abs(layoutDx) < 1 && Math.abs(layoutDy) < 1 ? null : { node, before, after, index };
      }).filter((item): item is { node: HTMLElement; before: DOMRect; after: DOMRect; index: number } => item !== null);
      movedNodes.sort((a, b) => {
        if (changedIndex < 0) return a.index - b.index;
        return Math.abs(a.index - changedIndex) - Math.abs(b.index - changedIndex);
      });
      movedNodes.forEach(({ node, before, after }, sequence) => {
        const dx = before.left - after.left;
        const dy = before.top - (after.top - appliedScrollDelta);
        node.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }], { duration: 420, delay: Math.min(sequence, 7) * 48, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
      });
    }
    previousRecipeRects.current = new Map(Array.from(grid.querySelectorAll<HTMLElement>("[data-recipe-id]")).map((node) => [node.dataset.recipeId ?? "", node.getBoundingClientRect()]));
    previousRecipeOrder.current = currentOrder;
    pendingRecipeChange.current = null;
  }, [recipeOrderKey, pantryRevision]);

  function addIngredient(value: string) { const normalized = value.trim(); if (!normalized) return; const exactMatch = allIngredients.find((item) => item.toLowerCase() === normalized.toLowerCase() && !pantry.includes(item)); if (!exactMatch) { setIngredientError("목록에서 재료를 선택해 주세요."); setIngredientSearchOpen(true); return; } setIngredientError(""); togglePantry(exactMatch); setIngredientInput(""); setIngredientSearchOpen(false); setActiveSuggestion(0); }
  function togglePantry(item: string, recipeId?: string) { let rects = new Map<string, DOMRect>(); let order: string[] = []; if (recipeGridRef.current) { const nodes = Array.from(recipeGridRef.current.querySelectorAll<HTMLElement>("[data-recipe-id]")); rects = new Map(nodes.map((node) => [node.dataset.recipeId ?? "", node.getBoundingClientRect()])); order = nodes.map((node) => node.dataset.recipeId ?? ""); previousRecipeRects.current = rects; previousRecipeOrder.current = order; nodes.forEach((node) => node.getAnimations().forEach((animation) => animation.cancel())); } pendingRecipeChange.current = recipeId ? { recipeId, rects, order } : null; setPantryRevision((current) => current + 1); setPantry((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item]); }
  function selectIngredient(item: string) { setIngredientError(""); togglePantry(item); setIngredientInput(""); setIngredientSearchOpen(false); setActiveSuggestion(0); }

  return <main className="app-shell">
    <header className="site-header"><a className="brand" href="#cookbook" aria-label="Cooktube 홈"><span className="brand-mark" aria-hidden="true"><span className="brand-pan" /><span className="brand-play">▶</span></span><span>Cooktube</span></a><nav className="primary-nav" aria-label="주요 메뉴"><button className={activeTab === "cookbook" ? "nav-link active" : "nav-link"} onClick={() => setActiveTab("cookbook")}>레시피 <span className="nav-count">{recipes.length}</span></button><button className={activeTab === "pipeline" ? "nav-link active" : "nav-link"} onClick={() => setActiveTab("pipeline")}>추출 과정 <span className="nav-count ai-count">AI</span></button><button className={activeTab === "about" ? "nav-link active" : "nav-link"} onClick={() => setActiveTab("about")}>채널 소개</button></nav><div className="header-actions"><button className="channel-button" onClick={() => setShowChannel(true)} aria-label="먹세편살 채널 정보 열기"><span className="header-channel-avatar"><img src="https://yt3.googleusercontent.com/77ZPw1Dc5Ta1opWMPTAqw06GVVIoSCdyFxLqfBdgPK0mEhDil3vFDCFwXQcpBEbpcHpxf_1I8A=s160-c-k-c0x00ffffff-no-rj" alt="먹세편살 채널 아이콘" /></span></button></div></header>
    {activeTab === "cookbook" ? <section id="cookbook" className="cookbook-page"><section className="workspace-layout"><div className="workspace-main"><section className="library-section"><div className="section-heading"><div><h2>레시피 모음</h2></div></div><div className="library-toolbar"><div className="filter-tabs">{["전체", "즐겨찾기"].map((filter) => <button key={filter} className={activeFilter === filter ? "filter-tab selected" : "filter-tab"} onClick={() => setActiveFilter(filter)}>{filter}<small>{filter === "전체" ? recipes.length : saved.length}</small></button>)}</div><div className="library-tools"><label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="레시피나 원본 영상 검색" aria-label="레시피나 원본 영상 검색" /></label><button className="view-toggle" onClick={() => setCompactView((compact) => !compact)} aria-pressed={compactView}>{compactView ? "큰 카드" : "작은 카드"} ◫</button></div></div><div ref={recipeGridRef} className={compactView ? "recipe-grid compact" : "recipe-grid"}>{visibleRecipes.map(({ recipe, owned, missing }) => <RecipeCard key={recipe.id} recipe={recipe} owned={owned} missing={missing} saved={saved.includes(recipe.id)} onSave={() => setSaved((current) => current.includes(recipe.id) ? current.filter((id) => id !== recipe.id) : [...current, recipe.id])} onToggleIngredient={togglePantry} />)}</div>{visibleRecipes.length === 0 && <div className="empty-state"><span>✦</span><h3>레시피가 없습니다</h3><p>검색어를 바꾸거나 재료를 더 선택해 보세요.</p><button onClick={() => { setSearch(""); setActiveFilter("전체"); }}>전체 보기</button></div>}</section></div><aside className="pantry-sidebar"><div className="pantry-card pantry-sticky"><button className="pantry-mobile-toggle" onClick={() => setPantryOpen((open) => !open)}><span><span className="eyebrow pantry-label">식재료</span><span className="pantry-chip-list" ref={pantryChipRef}>{pantry.length ? pantry.slice(0, visiblePantryCount).map((item) => <i key={item}>{item}</i>) : <i className="pantry-empty">선택된 재료 없음</i>}{pantry.length > visiblePantryCount && <i>+{pantry.length - visiblePantryCount}</i>}</span><span className="pantry-chip-measure" ref={pantryMeasureRef} aria-hidden="true">{pantry.map((item) => <i key={item}>{item}</i>)}</span></span><b>{pantryOpen ? "−" : "+"}</b></button><div className={pantryOpen ? "pantry-content" : "pantry-content collapsed"}><div className="ingredient-search-wrap"><form className="ingredient-form sidebar-form" onSubmit={(event) => { event.preventDefault(); addIngredient(ingredientInput); }}><input value={ingredientInput} onFocus={() => setIngredientSearchOpen(true)} onBlur={() => window.setTimeout(() => setIngredientSearchOpen(false), 120)} onChange={(event) => { setIngredientInput(event.target.value); setIngredientError(""); setActiveSuggestion(0); setIngredientSearchOpen(true); }} onKeyDown={(event) => { if (event.key === "ArrowDown" && ingredientMatches.length) { event.preventDefault(); setActiveSuggestion((current) => Math.min(current + 1, ingredientMatches.length - 1)); } else if (event.key === "ArrowUp" && ingredientMatches.length) { event.preventDefault(); setActiveSuggestion((current) => Math.max(current - 1, 0)); } else if (event.key === "Escape") { setIngredientSearchOpen(false); } else if (event.key === "Enter" && ingredientSearchOpen && ingredientMatches.length) { event.preventDefault(); selectIngredient(ingredientMatches[activeSuggestion] ?? ingredientMatches[0]); } }} placeholder="재료 검색" aria-label="재료 검색" role="combobox" aria-autocomplete="list" aria-expanded={ingredientSearchOpen && ingredientMatches.length > 0} aria-controls="ingredient-suggestions" aria-activedescendant={ingredientSearchOpen ? `ingredient-suggestion-${activeSuggestion}` : undefined} /><button type="submit">추가</button></form>{ingredientSearchOpen && ingredientMatches.length > 0 && <div id="ingredient-suggestions" className="ingredient-suggestions" role="listbox">{ingredientMatches.map((item, index) => <button type="button" role="option" aria-selected={index === activeSuggestion} id={`ingredient-suggestion-${index}`} className={index === activeSuggestion ? "active" : ""} key={item} onMouseDown={(event) => event.preventDefault()} onClick={() => selectIngredient(item)}>{item}</button>)}</div>}</div>{ingredientError && <p className="ingredient-error" role="alert">{ingredientError}</p>}<div id="ingredient-library" className="ingredient-library"><div className="ingredient-library-head"><span className="eyebrow">전체 재료</span><small>{allIngredients.length}개</small></div><div className="ingredient-options">{ingredientOptions.map((item) => <button key={item} className={pantry.includes(item) ? "ingredient-option owned" : "ingredient-option"} onClick={() => togglePantry(item)}><span>{item}</span><b>{pantry.includes(item) ? "✓" : "＋"}</b></button>)}</div>{allIngredients.length > 18 && <button className="show-all-ingredients" onClick={() => setShowAllIngredients((show) => !show)}>{showAllIngredients ? "간단히 보기" : `전체 ${allIngredients.length}개 보기`} <span>→</span></button>}</div></div></div></aside></section></section> : activeTab === "pipeline" ? <PipelineDashboard refreshKey={pipelineRefresh} onRefresh={() => setPipelineRefresh((value) => value + 1)} /> : <AboutChannel />}
    {showChannel && <div className="drawer-backdrop" onClick={() => setShowChannel(false)}><aside className="channel-drawer" onClick={(event) => event.stopPropagation()}><div className="drawer-header"><div><span className="eyebrow">채널 라이브러리</span><h2>먹세편살</h2></div><button className="close-button" onClick={() => setShowChannel(false)} aria-label="닫기">×</button></div><div className="channel-drawer-profile"><div className="channel-avatar"><img src="https://yt3.googleusercontent.com/77ZPw1Dc5Ta1opWMPTAqw06GVVIoSCdyFxLqfBdgPK0mEhDil3vFDCFwXQcpBEbpcHpxf_1I8A=s160-c-k-c0x00ffffff-no-rj" alt="먹세편살 채널 아이콘" /></div><div><strong>@meokse_pyeonsal</strong></div></div><p>먹세편살의 레시피와 영상을 한곳에 모았습니다.</p><a className="drawer-cookbook-button" href="https://www.youtube.com/@meokse_pyeonsal" target="_blank" rel="noreferrer">유튜브 채널 보기 <span>↗</span></a></aside></div>}
    <footer><span className="brand"><span className="brand-mark" aria-hidden="true"><span className="brand-pan" /><span className="brand-play">▶</span></span> Cooktube</span><span>좋아하는 크리에이터의 레시피를 한곳에.</span><span>요리하는 즐거움과 함께 <span className="heart">♥</span></span></footer>
  </main>;
}

function RecipeCard({ recipe, owned, missing, saved, onSave, onToggleIngredient }: { recipe: Recipe; owned: string[]; missing: string[]; saved: boolean; onSave: () => void; onToggleIngredient: (item: string, recipeId?: string) => void }) {
  const ready = missing.length === 0;
  return <article data-recipe-id={recipe.id} className={ready ? "recipe-card ready" : "recipe-card"}><div className="recipe-image" style={{ backgroundImage: `linear-gradient(180deg, transparent 35%, rgba(20, 24, 22, .7)), url(${youtubeThumbnail(recipe.sourceUrl)})` }}><button className={saved ? "save-button saved" : "save-button"} onClick={onSave} aria-label={saved ? "저장 해제" : "레시피 저장"}>{saved ? "♥" : "♡"}</button></div><div className="recipe-body"><h3>{recipe.title}</h3><p>{recipe.description}</p><div className="ingredient-summary"><span className="eyebrow">재료</span><div>{recipe.ingredients.map((item) => <button key={item} onClick={() => onToggleIngredient(item, recipe.id)} className={owned.includes(item) ? "ingredient owned" : "ingredient"}>{owned.includes(item) && <i>✓</i>}{item}</button>)}</div></div><div className="card-actions"><a href={recipe.sourceUrl} target="_blank" rel="noreferrer">영상 보기 <span>↗</span></a></div></div></article>;
}

type PipelineJob = { id: string; title: string; canonicalUrl: string; status: string; currentStage: string; createdAt?: string; errorMessage?: string | null };
const stageLabels: Record<string, string> = { source_captured: "원본 수집", evidence_collected: "근거 확인", recipes_extracted: "레시피 추출", review: "검토" };
const statusLabels: Record<string, string> = { pending: "대기 중", running: "진행 중", completed: "완료", blocked: "차단됨", failed: "실패" };

function PipelineDashboard({ refreshKey, onRefresh }: { refreshKey: number; onRefresh: () => void }) {
  const [url, setUrl] = useState("");
  const [jobs, setJobs] = useState<PipelineJob[]>([]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/pipeline/jobs").then((response) => response.json()).then((data) => { if (!cancelled && Array.isArray(data.jobs)) setJobs(data.jobs); }).catch(() => undefined);
    return () => { cancelled = true; };
  }, [refreshKey]);

  async function addVideo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!url.trim()) return;
    setSubmitting(true); setMessage("");
    try {
      const response = await fetch("/api/pipeline/ingest", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url, channelHandle: "@meokse_pyeonsal" }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "영상을 추가하지 못했어요.");
      setJobs((current) => [{ id: data.job.id, title: data.source.title, canonicalUrl: data.source.canonicalUrl, status: data.job.status, currentStage: data.job.currentStage }, ...current]);
      setUrl(""); setMessage("추가했어요. 다음 단계에서 자막과 댓글 근거를 모읍니다.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "영상을 추가하지 못했어요.");
    } finally { setSubmitting(false); }
  }

  const stages = ["source_captured", "evidence_collected", "recipes_extracted", "review"];
  function stageIndex(job: PipelineJob) { if (job.status === "blocked" || job.status === "failed") return 1; const index = stages.indexOf(job.currentStage); return index < 0 ? 0 : index; }

  return <section className="pipeline-page"><div className="pipeline-hero"><div><span className="eyebrow coral">레시피 추출 과정</span><h1>영상을 레시피로 바꿔요.</h1><p>유튜브 영상이나 쇼츠를 넣어 주세요. Cooktube가 원본 근거를 모으고, 여러 요리를 나누어 검토할 수 있는 레시피 후보를 만듭니다.</p></div><span className="pipeline-mark">✦</span></div><div className="pipeline-form-card"><form className="pipeline-form" onSubmit={addVideo}><label><span className="eyebrow">유튜브 원본</span><input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="영상, 쇼츠 또는 라이브 URL 붙여넣기" aria-label="유튜브 원본 URL" /></label><button className="coral-button" type="submit" disabled={submitting}>{submitting ? "추가 중…" : "추출 과정에 추가 ↗"}</button></form>{message && <p className="pipeline-message">{message}</p>}</div><div className="pipeline-stage-band">{[["01", "원본 수집", "제목, 설명, 썸네일"], ["02", "근거 확인", "자막, 고정 댓글, 링크"], ["03", "요리 분리", "이름, 재료, 조리 순서"], ["04", "검토", "신뢰도와 출처 기록"]].map(([number, title, detail]) => <div className="pipeline-stage" key={number}><b>{number}</b><strong>{title}</strong><span>{detail}</span></div>)}</div><div className="pipeline-grid"><section className="pipeline-jobs"><div className="section-heading"><div><span className="eyebrow">관리자 화면</span><h2>진행 중인 영상</h2></div><button className="refresh-button" onClick={onRefresh}>새로고침 ↻</button></div>{jobs.length === 0 ? <div className="pipeline-empty"><span>◌</span><h3>대기 중인 영상이 없어요</h3><p>위에서 먹세편살 영상을 추가하면 근거 수집을 시작합니다.</p></div> : <div className="job-list">{jobs.map((job) => <article className="job-row" key={job.id}><div className="job-row-main"><div className="job-thumbnail" style={{ backgroundImage: `url(${youtubeThumbnail(job.canonicalUrl)})` }} /><div><span className="eyebrow">{job.status === "blocked" ? "설정이 필요해요" : "추출 작업"}</span><h3>{job.title}</h3><a href={job.canonicalUrl} target="_blank" rel="noreferrer">원본 열기 ↗</a></div></div><div className="job-progress"><span className={`job-status ${job.status}`}>{statusLabels[job.status] ?? job.status}</span><div className="job-dots">{stages.map((stage, index) => <i key={stage} className={index <= stageIndex(job) ? "done" : ""} />)}</div><small>{stageLabels[job.currentStage] ?? job.currentStage}</small></div>{job.errorMessage && <p className="job-error">{job.errorMessage}</p>}</article>)}</div>}</section><aside className="pipeline-evidence"><span className="eyebrow">근거 우선</span><h2>무엇을 읽어내나요?</h2><p>레시피 카드는 그 근거만큼 신뢰할 수 있어요.</p><ul><li><span>01</span><div><strong>자막</strong><small>양, 시간, 말로 설명한 조리법.</small></div></li><li><span>02</span><div><strong>영상 설명</strong><small>크리에이터가 직접 적은 재료와 링크.</small></div></li><li><span>03</span><div><strong>고정 댓글</strong><small>정정 내용, 대체 재료, 추가 정보.</small></div></li><li><span>04</span><div><strong>검토 기록</strong><small>후보마다 인용문과 신뢰도를 보관해요.</small></div></li></ul><div className="pipeline-note"><strong>여러 요리도 나눌 수 있어요.</strong><span>한 영상에서 메인, 소스, 반찬, 변형 레시피를 각각의 카드로 만들 수 있습니다.</span></div></aside></div></section>;
}

function AboutChannel() { return <section id="about" className="about-page"><div className="about-hero"><div><span className="eyebrow coral">크리에이터 소개</span><h1>밥 해먹기,<br /><em>조금 더 편하게.</em></h1><p>먹세편살은 “밥 해먹기 귀찮은 여러분들을 위해” 집에서 해볼 만한 요리와 식비 이야기를 전합니다. Cooktube는 이 채널의 영상을 재료와 장보기 흐름으로 정리해, 영상을 멈추고 받아 적는 시간을 줄여줍니다.</p><a className="coral-button" href="https://www.youtube.com/@meokse_pyeonsal" target="_blank" rel="noreferrer">먹세편살 유튜브 보기 ↗</a></div><div className="about-photo"><span>먹세</span><small>먹세편살</small></div></div><div className="about-stats"><div><strong>{recipes.length}</strong><span>추가한 영상</span></div><div><strong>{recipes.length}</strong><span>레시피 카드</span></div></div><div className="pipeline-section"><div><span className="eyebrow">영상을 저장해두기만 하지 말고</span><h2>유튜버에게<br />나의 냉장고를 부탁해</h2></div><div className="pipeline-steps"><div><b>01</b><strong>원본 수집</strong><p>영상 제목, 설명, 자막, 고정 댓글, 크리에이터 링크를 모아요.</p></div><div><b>02</b><strong>요리 후보 추출</strong><p>요리의 경계를 찾고, 이름을 다듬어 영상 속 요리를 나눠요.</p></div><div><b>03</b><strong>재료 근거 연결</strong><p>자막과 댓글에서 양을 확인하고 신뢰도와 빈틈을 표시해요.</p></div><div><b>04</b><strong>요리 가능한 카드로 정리</strong><p>재료, 출처, 대체 재료, 장보기 링크와 검토 기록을 보여줘요.</p></div></div></div></section>; }
