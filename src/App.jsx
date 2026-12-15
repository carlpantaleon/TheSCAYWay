
import React, { useState, useEffect, useMemo } from 'react';
import {
  SITE_META,
  QUOTES,
  ADVENTURES,
  RECIPES_AND_CAMP,
  PHOTOGRAPHS,
  ARTWORKS,
} from './data/siteData';

// ============================================================================
// AUTHOR PROFILE CONFIG — Replace profileImage with './images/sofia.jpg' once
// you upload Sofia's photo into public/images/
// ============================================================================
const AUTHOR_PROFILE = {
  name: 'Sofia Soledad',
  age: '13',
  location: 'Philippines',
  badge: 'About the Author • 13 • Philippines',
  headline: 'Meet Sofia Soledad',
  subtitle: 'Curious explorer, outdoor beginner, painter, and believer in weird & wonderful hobbies.',
  profileImage: '', // Example: './images/sofia.jpg'
  hobbies: [
    {
      title: 'Hiking & Exploring Nature',
      tag: 'Trails & Fresh Air',
      icon: 'mountain',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
      description:
        'Stepping onto quiet trails, noticing mossy rocks and wild ferns, and discovering views you only earn on foot.',
    },
    {
      title: 'Backpacking & Traveling',
      tag: 'Pack Light, Go Far',
      icon: 'compass',
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80',
      description:
        'Learning how to carry everything you need on your back and stay curious in unfamiliar places.',
    },
    {
      title: 'Camping & Outdoor Adventures',
      tag: 'Under the Pines',
      icon: 'flame',
      image: 'https://images.unsplash.com/photo-1510312305653-8ed4962ae754?auto=format&fit=crop&w=900&q=80',
      description:
        'Pitching camp, listening to evening wind in the trees, and slowing down away from screens and schedules.',
    },
    {
      title: 'Painting & Creative Expression',
      tag: 'Sketchbooks & Color',
      icon: 'palette',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80',
      description:
        'Mixing colors, filling sketchbook pages with landscapes and nature studies, and making art just for the joy of it.',
    },
    {
      title: 'Cooking & Food Experiments',
      tag: 'Kitchen & Campfire',
      icon: 'utensils',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
      description:
        'Trying new ingredients, testing simple recipes from scratch, and figuring out what tastes best after a long day outside.',
    },
    {
      title: 'Playing Different Sports',
      tag: 'Movement & Energy',
      icon: 'activity',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
      description:
        'Staying active, picking up different sports, and enjoying the focus and teamwork that come with moving.',
    },
  ],
};

function Icon({ name, className = 'w-4 h-4' }) {
  const icons = {
    compass: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
    mountain: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M8 3l4 8 5-5 5 15H2L8 3z" />
      </svg>
    ),
    flame: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
    camera: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
    palette: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    ),
    utensils: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </svg>
    ),
    activity: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <circle cx="12" cy="12" r="10" />
        <path d="M4.93 4.93l14.14 14.14" />
        <path d="M14.83 9.17l-5.66 5.66" />
      </svg>
    ),
    heart: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    user: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    menu: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    ),
    x: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    ),
    arrowRight: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    ),
    arrowLeft: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
    ),
    mapPin: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    clock: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    chevronLeft: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <polyline points="15 18 9 12 15 6" />
      </svg>
    ),
    chevronRight: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <polyline points="9 18 15 12 9 6" />
      </svg>
    ),
    search: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    sparkles: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
        <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
      </svg>
    ),
    send: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
    share: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
    expand: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
        <polyline points="15 3 21 3 21 9" />
        <polyline points="9 21 3 21 3 15" />
        <line x1="21" y1="3" x2="14" y2="10" />
        <line x1="3" y1="21" x2="10" y2="14" />
      </svg>
    ),
  };
  return icons[name] || null;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', title: 'TheSCAYWay — Find Your Way. Follow the Wild.' },
  { id: 'adventures', label: 'Adventures', title: 'Adventures & Trail Journal — TheSCAYWay' },
  { id: 'camp-kitchen', label: 'Camp & Kitchen', title: 'Camp & Kitchen — TheSCAYWay' },
  { id: 'photography', label: 'Photography', title: 'Nature Photography Portfolio — TheSCAYWay' },
  { id: 'creative-corner', label: 'Creative Corner', title: 'Creative Corner & Art Studio — TheSCAYWay' },
  { id: 'about', label: 'Meet Sofia', title: 'Meet Sofia Soledad — About the Author | TheSCAYWay' },
];

function parseHashRoute() {
  const raw = (window.location.hash || '').replace(/^#\/?/, '');
  if (!raw) return { page: 'home', postId: null };
  const [pagePart, idPart] = raw.split('/');
  const validPages = NAV_ITEMS.map((n) => n.id);
  const page = validPages.includes(pagePart) ? pagePart : 'home';
  return { page, postId: idPart || null };
}

export default function App() {
  const initialRoute = parseHashRoute();
  const [activePage, setActivePage] = useState(initialRoute.page);
  const [activePostId, setActivePostId] = useState(initialRoute.postId);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxItems, setLightboxItems] = useState([]);
  const [copiedLink, setCopiedLink] = useState(false);

  const navigateTo = (page, postId = null) => {
    setActivePage(page);
    setActivePostId(postId);
    const nextHash = postId ? `#/${page}/${postId}` : page === 'home' ? '' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
    setCopiedLink(false);
  };

  useEffect(() => {
    const onHashOrPop = () => {
      const parsed = parseHashRoute();
      setActivePage(parsed.page);
      setActivePostId(parsed.postId);
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  const selectedAdventure = useMemo(
    () => (activePage === 'adventures' && activePostId ? ADVENTURES.find((a) => a.id === activePostId) || null : null),
    [activePage, activePostId]
  );

  const selectedRecipe = useMemo(
    () => (activePage === 'camp-kitchen' && activePostId ? RECIPES_AND_CAMP.find((r) => r.id === activePostId) || null : null),
    [activePage, activePostId]
  );

  const selectedArt = useMemo(
    () => (activePage === 'creative-corner' && activePostId ? ARTWORKS.find((art) => art.id === activePostId) || null : null),
    [activePage, activePostId]
  );

  useEffect(() => {
    if (selectedAdventure) {
      document.title = `${selectedAdventure.title} — TheSCAYWay`;
      return;
    }
    if (selectedRecipe) {
      document.title = `${selectedRecipe.title} — Camp & Kitchen | TheSCAYWay`;
      return;
    }
    if (selectedArt) {
      document.title = `${selectedArt.title} — Creative Corner | TheSCAYWay`;
      return;
    }
    const current = NAV_ITEMS.find((item) => item.id === activePage);
    if (current) {
      document.title = current.title;
    }
  }, [activePage, selectedAdventure, selectedRecipe, selectedArt]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % lightboxItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + lightboxItems.length) % lightboxItems.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, lightboxItems]);

  const openLightbox = (items, index) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  const toggleIngredient = (recipeId, idx) => {
    const key = `${recipeId}-${idx}`;
    setCheckedIngredients((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyPostLink = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5ED] text-[#243D2C] paper-grain selection:bg-[#A3B18A]/40">
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F5ED]/95 backdrop-blur-md shadow-sm border-b border-[#243D2C]/10 py-3'
            : 'bg-[#F7F5ED]/85 backdrop-blur-sm border-b border-[#243D2C]/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <span className="w-10 h-10 rounded-full bg-[#243D2C] text-[#F7F5ED] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-sm">
              <Icon name="compass" className="w-5 h-5 text-[#A3B18A]" />
            </span>
            <div>
              <span className="block font-editorial text-2xl font-bold tracking-tight text-[#243D2C] leading-none">
                TheSCAYWay
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#647653] mt-1 font-medium">
                Outdoor & Creative Journal
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#243D2C] text-[#F7F5ED] shadow-sm'
                      : 'text-[#243D2C]/80 hover:text-[#243D2C] hover:bg-[#E8DFCA]/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#243D2C] hover:bg-[#E8DFCA]/70 transition-colors"
            aria-label="Toggle Menu"
          >
            <Icon name={mobileMenuOpen ? 'x' : 'menu'} className="w-6 h-6" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F7F5ED] border-b border-[#243D2C]/15 px-4 pt-3 pb-6 space-y-2 animate-fade-in">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#243D2C] text-[#F7F5ED]'
                      : 'text-[#243D2C] hover:bg-[#E8DFCA]/70'
                  }`}
                >
                  <span>{item.label}</span>
                  <Icon name="arrowRight" className="w-4 h-4 opacity-70" />
                </button>
              );
            })}
          </div>
        )}
      </header>

      <main className="flex-grow">
        {activePage === 'home' && (
          <HomePage onNavigate={navigateTo} onOpenLightbox={openLightbox} />
        )}

        {activePage === 'adventures' &&
          (selectedAdventure ? (
            <AdventureDetailPage
              adventure={selectedAdventure}
              onBack={() => navigateTo('adventures')}
              onSelectAdventure={(id) => navigateTo('adventures', id)}
              onCopyLink={handleCopyPostLink}
              copiedLink={copiedLink}
            />
          ) : (
            <AdventuresPage onSelectAdventure={(id) => navigateTo('adventures', id)} />
          ))}

        {activePage === 'camp-kitchen' &&
          (selectedRecipe ? (
            <RecipeDetailPage
              recipe={selectedRecipe}
              checkedIngredients={checkedIngredients}
              onToggleIngredient={toggleIngredient}
              onBack={() => navigateTo('camp-kitchen')}
              onSelectRecipe={(id) => navigateTo('camp-kitchen', id)}
              onCopyLink={handleCopyPostLink}
              copiedLink={copiedLink}
            />
          ) : (
            <CampKitchenPage onSelectRecipe={(id) => navigateTo('camp-kitchen', id)} />
          ))}

        {activePage === 'photography' && (
          <PhotographyPage onOpenLightbox={openLightbox} />
        )}

        {activePage === 'creative-corner' &&
          (selectedArt ? (
            <ArtworkDetailPage
              artwork={selectedArt}
              onBack={() => navigateTo('creative-corner')}
              onSelectArt={(id) => navigateTo('creative-corner', id)}
              onCopyLink={handleCopyPostLink}
              copiedLink={copiedLink}
            />
          ) : (
            <CreativeCornerPage onSelectArt={(id) => navigateTo('creative-corner', id)} />
          ))}

        {activePage === 'about' && <AboutAuthorPage onNavigate={navigateTo} />}
      </main>

      <Footer onNavigate={(page) => navigateTo(page)} />

      {lightboxIndex !== null && lightboxItems[lightboxIndex] && (
        <PhotoLightbox
          items={lightboxItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length)
          }
          onNext={() => setLightboxIndex((lightboxIndex + 1) % lightboxItems.length)}
        />
      )}
    </div>
  );
}

/* ============================================================================
   PAGE 6: ABOUT THE AUTHOR — MEET SOFIA SOLEDAD
   ============================================================================ */
function AboutAuthorPage({ onNavigate }) {
  return (
    <div className="animate-fade-in">
      {/* A. HERO SECTION — MEET THE AUTHOR */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="rounded-3xl bg-[#E8DFCA]/65 border border-[#243D2C]/15 p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm">
          {/* Scrapbook Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="bg-white p-4 pb-6 rounded-3xl shadow-md border border-[#243D2C]/10 -rotate-1 transition-transform duration-300 hover:rotate-0">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-[#A3B18A]/30 via-[#E8DFCA]/70 to-[#806044]/20 border-2 border-dashed border-[#647653]/45 flex flex-col items-center justify-center text-center p-6">
                  {AUTHOR_PROFILE.profileImage ? (
                    <img
                      src={AUTHOR_PROFILE.profileImage}
                      alt={`${AUTHOR_PROFILE.name} — Creator of TheSCAYWay`}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <>
                      <div className="w-16 h-16 rounded-full bg-[#243D2C] text-[#F7F5ED] flex items-center justify-center mb-4 shadow-sm">
                        <Icon name="camera" className="w-7 h-7 text-[#A3B18A]" />
                      </div>
                      <p className="font-editorial text-2xl font-semibold text-[#243D2C]">
                        Sofia’s Photo Slot
                      </p>
                      <p className="text-xs text-[#647653] mt-2 leading-relaxed max-w-[220px]">
                        Replace with your favorite trail, painting, or outdoor portrait anytime in{' '}
                        <code className="font-mono text-[#243D2C]">AUTHOR_PROFILE</code>.
                      </p>
                    </>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between px-1">
                  <div>
                    <p className="font-editorial text-xl font-semibold text-[#243D2C] leading-none">
                      {AUTHOR_PROFILE.name}
                    </p>
                    <p className="text-xs text-[#647653] mt-1">
                      Age {AUTHOR_PROFILE.age} • {AUTHOR_PROFILE.location}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#243D2C] text-[#F7F5ED] text-[11px] font-medium">
                    Creator
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Introduction Copy */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#243D2C] text-[#F7F5ED] text-xs uppercase tracking-[0.2em] font-medium mb-5">
              <Icon name="compass" className="w-3.5 h-3.5 text-[#A3B18A]" />
              {AUTHOR_PROFILE.badge}
            </span>

            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-[#243D2C] leading-[1.08] mb-4">
              {AUTHOR_PROFILE.headline}
            </h1>

            <p className="font-editorial italic text-2xl sm:text-3xl text-[#806044] leading-snug mb-6">
              {AUTHOR_PROFILE.subtitle}
            </p>

            <p className="text-[#243D2C]/85 text-base sm:text-lg leading-relaxed mb-8">
              Hi! I’m Sofia—the person behind <strong>TheSCAYWay</strong>. Welcome to my corner of
              the internet, where muddy hiking boots, paint-stained fingers, camp recipes, and
              everyday curiosity all live in one place.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('adventures')}
                className="px-6 py-3 rounded-full bg-[#243D2C] text-[#F7F5ED] text-sm font-semibold hover:bg-[#647653] transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                Explore My Adventures
                <Icon name="arrowRight" className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('creative-corner')}
                className="px-6 py-3 rounded-full bg-[#F7F5ED] text-[#243D2C] border border-[#243D2C]/20 text-sm font-semibold hover:bg-white transition-colors"
              >
                Visit Creative Corner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* B. MY STORY */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-center gap-3 mb-3">
          <span className="h-px w-8 bg-[#806044]" />
          <span className="text-xs uppercase tracking-[0.24em] text-[#806044] font-semibold">
            My Story
          </span>
        </div>

        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-[#243D2C] mb-6 leading-tight">
          Who I Am & How I Spend My Days
        </h2>

        <div className="space-y-5 text-[#243D2C]/85 text-base sm:text-lg leading-relaxed">
          <p>
            My name is <strong>Sofia Soledad</strong>, I’m 13 years old, and I’m from the
            Philippines. If there’s one thing that describes me best, it’s that I love trying new
            things—especially the kinds of hobbies that take me outside or let me make something
            with my own hands.
          </p>
          <p>
            While a lot of people my age spend most of their free time scrolling through the same
            trends, I’ve always been drawn to things that feel a little different: packing a bag for
            a trail, setting up camp outdoors, painting landscapes, cooking new dishes from scratch,
            and jumping into different sports whenever I get the chance.
          </p>
          <p>
            I don’t think you have to pick just one box to fit into. You can love getting dusty on a
            hike in the morning and spend the afternoon quietly painting or testing a recipe in the
            kitchen. That mix of energy, creativity, and curiosity is what makes life fun for me.
          </p>
        </div>
      </section>

      {/* C. THINGS I LOVE */}
      <section className="bg-[#E8DFCA]/55 border-y border-[#243D2C]/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs uppercase tracking-[0.24em] text-[#647653] font-semibold">
              Things I Love
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-[#243D2C] mt-1 mb-3">
              Six Hobbies That Keep Me Curious
            </h2>
            <p className="text-sm sm:text-base text-[#243D2C]/80 leading-relaxed">
              Every hobby teaches me something different—patience on the trail, creativity on paper,
              and confidence when trying something unfamiliar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {AUTHOR_PROFILE.hobbies.map((hobby) => (
              <article
                key={hobby.title}
                className="group bg-[#F7F5ED] rounded-2xl overflow-hidden border border-[#243D2C]/10 hover:border-[#243D2C]/30 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={hobby.image}
                    alt={hobby.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#243D2C]/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#F7F5ED]/95 text-[#243D2C] flex items-center justify-center shadow-sm">
                    <Icon name={hobby.icon} className="w-4 h-4 text-[#243D2C]" />
                  </span>
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#243D2C]/85 text-[#E8DFCA] text-[11px] font-medium">
                    {hobby.tag}
                  </span>
                </div>

                <div className="p-6 flex-grow">
                  <h3 className="font-editorial text-2xl font-semibold text-[#243D2C] mb-2">
                    {hobby.title}
                  </h3>
                  <p className="text-sm text-[#243D2C]/80 leading-relaxed">{hobby.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. WHY I STARTED THIS WEBSITE + E. WHAT THIS WEBSITE MEANS TO ME */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Why I Started This Website */}
          <div className="lg:col-span-7 bg-white/85 rounded-3xl p-7 sm:p-10 border border-[#243D2C]/10 shadow-sm">
            <span className="text-xs uppercase tracking-[0.24em] text-[#806044] font-semibold">
              Why I Started This Website
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#243D2C] mt-2 mb-5 leading-tight">
              Having Niche Hobbies Doesn’t Mean You’re Alone
            </h2>
            <div className="space-y-4 text-[#243D2C]/85 text-base leading-relaxed mb-7">
              <p>
                When your favorite hobbies are a little different from everyone else’s around you,
                it’s easy to feel like you’re the only person who cares about them. I built this
                website to be a reminder that you’re definitely not alone.
              </p>
              <p>
                Everyone deserves a space where they can explore what genuinely interests them,
                pick up useful ideas, and feel proud of the things they enjoy—even if those things
                aren’t the most popular hobbies at school or online.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {[
                'Connect with people who share similar interests',
                'Encourage others to try new hobbies & experiences',
                'Share useful ideas and things I learn along the way',
                'Inspire people to embrace their unique interests',
                'Express my personality, creativity, and thoughts',
                'Build a welcoming space to discover something new',
              ].map((goal) => (
                <div
                  key={goal}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-[#E8DFCA]/55 text-[#243D2C]"
                >
                  <Icon name="check" className="w-4 h-4 text-[#647653] shrink-0 mt-0.5" />
                  <span>{goal}</span>
                </div>
              ))}
            </div>
          </div>

          {/* What This Website Means to Me */}
          <div className="lg:col-span-5 bg-[#243D2C] text-[#F7F5ED] rounded-3xl p-7 sm:p-10 shadow-md">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#A3B18A] font-semibold mb-3">
              <Icon name="sparkles" className="w-4 h-4" />
              What This Space Means to Me
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F7F5ED] mb-5 leading-tight">
              More Than Just Pages & Articles
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#F7F5ED]/85 leading-relaxed">
              <p>
                To me, <strong>TheSCAYWay</strong> isn’t just a website or a list of posts. It’s a
                living creative journal and outdoor scrapbook where curiosity, creativity,
                adventure, and individuality come together.
              </p>
              <p>
                It’s a place where I can document what I’m learning—from trail notes and camp meals
                to sketches and sports—and hopefully spark someone else’s curiosity to try
                something they’ve always wanted to do.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F7F5ED]/15 grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="block text-[#A3B18A] uppercase tracking-wider">Mood</span>
                <strong className="text-sm text-white mt-0.5 block">Curious & Adventurous</strong>
              </div>
              <div>
                <span className="block text-[#A3B18A] uppercase tracking-wider">Home Base</span>
                <strong className="text-sm text-white mt-0.5 block">Philippines</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. A LITTLE MESSAGE TO VISITORS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        <div className="rounded-3xl bg-[#E8DFCA] border border-[#243D2C]/15 p-8 sm:p-12 text-center shadow-sm">
          <div className="w-11 h-11 rounded-full bg-[#243D2C] text-[#A3B18A] flex items-center justify-center mx-auto mb-5">
            <Icon name="heart" className="w-5 h-5" />
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-[#806044] font-semibold">
            A Little Message to Visitors
          </span>

          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-[#243D2C] mt-2 mb-5">
            Never Feel Embarrassed About Loving Something Different
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#243D2C]/85 leading-relaxed mb-8">
            Thank you for stopping by and spending time here. Whatever you’re into—whether it’s
            hiking trails, painting quietly in your room, learning to cook, playing a sport, or
            starting a brand-new hobby from scratch—stay curious, keep exploring, and never feel
            embarrassed about enjoying something that makes you different.
          </p>

          <p className="font-editorial italic text-2xl text-[#806044] mb-8">
            — Sofia Soledad
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('home')}
              className="px-6 py-3 rounded-full bg-[#243D2C] text-[#F7F5ED] text-sm font-semibold hover:bg-[#647653] transition-colors"
            >
              Back to Home
            </button>
            <button
              onClick={() => onNavigate('camp-kitchen')}
              className="px-6 py-3 rounded-full bg-[#F7F5ED] text-[#243D2C] border border-[#243D2C]/20 text-sm font-semibold hover:bg-white transition-colors"
            >
              Check Out Camp & Kitchen
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PAGE 1: HOME
   ============================================================================ */
function HomePage({ onNavigate, onOpenLightbox }) {
  const [quoteIdx, setQuoteIdx] = useState(0);

  const pillars = [
    {
      page: 'adventures',
      title: 'Adventures & Trails',
      desc: 'High-altitude ridge traverses, misty pine camps, and field dispatches from the backcountry.',
      icon: 'mountain',
      image: ADVENTURES[0].coverImage,
      tag: 'Explore Trails',
    },
    {
      page: 'camp-kitchen',
      title: 'Camp & Kitchen',
      desc: 'Cast-iron ember cooking, ultralight trail ramen, morning pour-overs, and tarp setups.',
      icon: 'flame',
      image: RECIPES_AND_CAMP[0].image,
      tag: 'View Recipes',
    },
    {
      page: 'photography',
      title: 'Nature Photography',
      desc: 'Quiet frames of alpine alpenglow, cathedral forests, cascading gorges, and starlit camps.',
      icon: 'camera',
      image: PHOTOGRAPHS[2].url,
      tag: 'Open Gallery',
    },
    {
      page: 'creative-corner',
      title: 'Creative Corner',
      desc: 'Plein air watercolors, sepia field sketches, landscape oils, and hand-drawn trail maps.',
      icon: 'palette',
      image: ARTWORKS[0].image,
      tag: 'Enter Studio',
    },
  ];

  return (
    <div className="animate-fade-in">
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#243D2C]">
        <img
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2000&q=85"
          alt="Misty mountain ridges at sunrise"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#243D2C]/70 via-[#243D2C]/45 to-[#243D2C]/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-[#F7F5ED] py-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F7F5ED]/15 backdrop-blur-md border border-[#F7F5ED]/25 text-xs uppercase tracking-[0.25em] text-[#E8DFCA] mb-6">
            <Icon name="compass" className="w-3.5 h-3.5 text-[#A3B18A]" />
            Field Journal & Creative Portfolio
          </span>
          <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.08] mb-6">
            Find Your Way. <br />
            <span className="italic font-normal text-[#E8DFCA]">Follow the Wild.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#F7F5ED]/90 font-light leading-relaxed mb-10">
            Welcome to <strong className="font-semibold text-white">TheSCAYWay</strong> — a personal
            chronicle of mountain trails, woodsmoke recipes, quiet photographs, and watercolors
            painted along the path.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('adventures')}
              className="px-7 py-3.5 rounded-full bg-[#A3B18A] text-[#243D2C] font-semibold text-sm tracking-wide hover:bg-[#F7F5ED] transition-all duration-300 shadow-lg flex items-center gap-2"
            >
              Read Trail Dispatches
              <Icon name="arrowRight" className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-7 py-3.5 rounded-full bg-[#243D2C]/60 backdrop-blur-md text-[#F7F5ED] border border-[#F7F5ED]/35 font-medium text-sm tracking-wide hover:bg-[#F7F5ED]/15 transition-all duration-300"
            >
              Meet Sofia
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <span className="text-xs uppercase tracking-[0.25em] text-[#806044] font-semibold">
          The Ethos
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-[#243D2C] mt-3 mb-6 leading-tight">
          Slow miles, honest meals over glowing embers, and a sketchbook tucked beside the compass.
        </h2>
        <p className="text-[#243D2C]/80 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
          TheSCAYWay was created as a living digital field notebook—bridging backcountry exploration
          with creative stillness. Whether pitching a tarp under rain-heavy pines, simmering trail
          broth at dusk, or capturing morning mist on cotton paper, every entry celebrates simple
          living in wild places.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#647653] font-semibold">
              Chapters of the Journal
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#243D2C] mt-1">
              Explore by Discipline
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item) => (
            <div
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-[#E8DFCA]/45 border border-[#243D2C]/10 hover:border-[#243D2C]/30 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#243D2C]/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#F7F5ED]/90 text-[#243D2C] flex items-center justify-center shadow-sm">
                  <Icon name={item.icon} className="w-4 h-4 text-[#243D2C]" />
                </span>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#243D2C] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#243D2C]/75 leading-relaxed mb-5">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#806044] group-hover:text-[#243D2C] transition-colors">
                  {item.tag}
                  <Icon name="arrowRight" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#E8DFCA]/55 border-y border-[#243D2C]/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#806044] font-semibold">
                Recent Trail Notes
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#243D2C] mt-1">
                Featured Adventures
              </h2>
            </div>
            <button
              onClick={() => onNavigate('adventures')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#243D2C] hover:text-[#806044] transition-colors"
            >
              View All Expeditions <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ADVENTURES.slice(0, 2).map((adv) => (
              <article
                key={adv.id}
                onClick={() => onNavigate('adventures', adv.id)}
                className="group cursor-pointer bg-[#F7F5ED] rounded-2xl overflow-hidden border border-[#243D2C]/10 shadow-sm hover:shadow-md transition-all duration-300 grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-5 relative h-64 md:h-auto overflow-hidden">
                  <img
                    src={adv.coverImage}
                    alt={adv.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#243D2C]/85 text-[#F7F5ED] text-[11px] font-medium">
                    {adv.difficulty}
                  </span>
                </div>
                <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#647653] font-medium mb-2">
                      <Icon name="mapPin" className="w-3.5 h-3.5" />
                      <span>{adv.location}</span>
                      <span>•</span>
                      <span>{adv.elevation}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#243D2C] group-hover:text-[#806044] transition-colors mb-3">
                      {adv.title}
                    </h3>
                    <p className="text-sm text-[#243D2C]/75 leading-relaxed mb-4">{adv.excerpt}</p>
                  </div>
                  <div className="pt-3 border-t border-[#243D2C]/10 flex items-center justify-between text-xs text-[#243D2C]/70">
                    <span>
                      {adv.distance} • {adv.duration}
                    </span>
                    <span className="font-semibold text-[#243D2C] flex items-center gap-1">
                      Read Post <Icon name="arrowRight" className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#647653] font-semibold">
              Through the Lens
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#243D2C] mt-1">
              Photography Highlights
            </h2>
          </div>
          <button
            onClick={() => onNavigate('photography')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#243D2C] hover:text-[#806044] transition-colors"
          >
            Enter Full Masonry Portfolio <Icon name="arrowRight" className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PHOTOGRAPHS.slice(0, 4).map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => onOpenLightbox(PHOTOGRAPHS.slice(0, 4), index)}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer bg-[#243D2C]"
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#243D2C]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 text-[#F7F5ED]">
                <span className="text-[10px] uppercase tracking-widest text-[#A3B18A] block mb-1">
                  {photo.category}
                </span>
                <h3 className="font-editorial text-xl font-medium leading-snug">{photo.title}</h3>
              </div>
              <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#F7F5ED]/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Icon name="expand" className="w-4 h-4" />
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#243D2C] text-[#F7F5ED] py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Icon name="sparkles" className="w-6 h-6 text-[#A3B18A] mx-auto mb-6" />
          <blockquote className="font-editorial italic text-3xl sm:text-4xl md:text-5xl font-normal leading-snug text-[#F7F5ED] mb-6">
            “{QUOTES[quoteIdx].text}”
          </blockquote>
          <p className="text-xs uppercase tracking-[0.25em] text-[#A3B18A] mb-8">
            — {QUOTES[quoteIdx].author}
          </p>
          <div className="flex items-center justify-center gap-2">
            {QUOTES.map((_, i) => (
              <button
                key={i}
                onClick={() => setQuoteIdx(i)}
                aria-label={`Quote ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  quoteIdx === i ? 'w-8 bg-[#A3B18A]' : 'w-2 bg-[#F7F5ED]/30 hover:bg-[#F7F5ED]/60'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}

/* ============================================================================
   PAGE 2: ADVENTURES + DEDICATED POST VIEW
   ============================================================================ */
function AdventuresPage({ onSelectAdventure }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Hiking & Trekking', 'Camping & Backpacking', 'Mountain Exploration'];

  const filtered = useMemo(() => {
    return ADVENTURES.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-3xl mb-12">
        <span className="text-xs uppercase tracking-[0.25em] text-[#806044] font-semibold">
          Trail Dispatches & Field Logs
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-[#243D2C] mt-2 mb-4">
          Adventures in the Wild
        </h1>
        <p className="text-[#243D2C]/80 text-base sm:text-lg leading-relaxed">
          Detailed trail notes, elevation profiles, gear reflections, and photo stories from ridge
          traverses, forest camps, and mountain exploration. Click any adventure to open its own
          dedicated post page.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#243D2C]/15">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-[#243D2C] text-[#F7F5ED]'
                  : 'bg-[#E8DFCA]/70 text-[#243D2C] hover:bg-[#E8DFCA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Icon name="search" className="w-4 h-4 text-[#647653] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search trail or location..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white/80 border border-[#243D2C]/15 text-sm text-[#243D2C] placeholder:text-[#243D2C]/45 focus:outline-none focus:border-[#243D2C]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-[#E8DFCA]/40 rounded-2xl">
          <p className="font-editorial text-2xl text-[#243D2C] mb-2">No matching trail logs found</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="text-sm font-semibold text-[#806044] underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((adv) => (
            <article
              key={adv.id}
              onClick={() => onSelectAdventure(adv.id)}
              className="group cursor-pointer bg-white/85 rounded-2xl overflow-hidden border border-[#243D2C]/10 hover:border-[#243D2C]/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={adv.coverImage}
                  alt={adv.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#243D2C]/75 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#243D2C]/90 text-[#F7F5ED] text-xs font-medium">
                    {adv.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#F7F5ED]/95 text-[#243D2C] text-xs font-semibold">
                    {adv.difficulty}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F7F5ED]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Icon name="mapPin" className="w-3.5 h-3.5 text-[#A3B18A]" />
                    {adv.location}
                  </span>
                  <span className="bg-[#243D2C]/70 px-2.5 py-1 rounded-md">{adv.elevation}</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#243D2C] group-hover:text-[#806044] transition-colors mb-3">
                    {adv.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#243D2C]/75 leading-relaxed mb-6">
                    {adv.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#243D2C]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#647653] font-medium">
                  <div className="flex items-center gap-4">
                    <span>Distance: {adv.distance}</span>
                    <span>•</span>
                    <span>{adv.duration}</span>
                  </div>
                  <span className="text-[#243D2C] font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Open Post Page <Icon name="arrowRight" className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function AdventureDetailPage({ adventure, onBack, onSelectAdventure, onCopyLink, copiedLink }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const currentIdx = ADVENTURES.findIndex((a) => a.id === adventure.id);
  const nextAdventure = ADVENTURES[(currentIdx + 1) % ADVENTURES.length];

  return (
    <article className="animate-fade-in max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8DFCA]/80 hover:bg-[#E8DFCA] text-sm font-medium text-[#243D2C] transition-colors"
        >
          <Icon name="arrowLeft" className="w-4 h-4" />
          Back to All Adventures
        </button>

        <button
          onClick={onCopyLink}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-[#243D2C]/15 hover:border-[#243D2C] text-xs font-semibold text-[#243D2C] transition-colors"
        >
          <Icon name="share" className="w-3.5 h-3.5" />
          {copiedLink ? 'Post Link Copied!' : 'Copy Post Link'}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#806044] mb-3">
        <span>{adventure.category}</span>
        <span>•</span>
        <span>{adventure.location}</span>
      </div>

      <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-[#243D2C] leading-tight mb-6">
        {adventure.title}
      </h1>

      <div className="rounded-3xl overflow-hidden bg-[#243D2C] shadow-md mb-6">
        <div className="relative h-72 sm:h-[460px]">
          <img
            src={adventure.gallery[activePhoto]}
            alt={adventure.title}
            className="w-full h-full object-cover"
          />
        </div>
        {adventure.gallery.length > 1 && (
          <div className="p-4 bg-[#243D2C] flex items-center justify-between gap-4">
            <div className="flex gap-2 overflow-x-auto">
              {adventure.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhoto(i)}
                  className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                    activePhoto === i ? 'border-[#A3B18A]' : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <span className="text-xs text-[#E8DFCA] shrink-0">
              Photo {activePhoto + 1} of {adventure.gallery.length}
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#E8DFCA]/65 border border-[#243D2C]/10 mb-10 text-xs">
        <div>
          <span className="block text-[#647653]">Elevation</span>
          <strong className="text-sm text-[#243D2C]">{adventure.elevation}</strong>
        </div>
        <div>
          <span className="block text-[#647653]">Distance</span>
          <strong className="text-sm text-[#243D2C]">{adventure.distance}</strong>
        </div>
        <div>
          <span className="block text-[#647653]">Difficulty</span>
          <strong className="text-sm text-[#243D2C]">{adventure.difficulty}</strong>
        </div>
        <div>
          <span className="block text-[#647653]">Season</span>
          <strong className="text-sm text-[#243D2C]">{adventure.season}</strong>
        </div>
      </div>

      <div className="space-y-6 text-[#243D2C]/90 text-base sm:text-lg leading-relaxed mb-10">
        {adventure.story.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      <div className="p-6 rounded-2xl bg-[#243D2C] text-[#F7F5ED] text-sm mb-12">
        <strong className="text-[#A3B18A] block text-xs uppercase tracking-wider mb-1.5">
          Key Pack & Field Notes
        </strong>
        {adventure.gearNotes}
      </div>

      {nextAdventure && nextAdventure.id !== adventure.id && (
        <div
          onClick={() => {
            setActivePhoto(0);
            onSelectAdventure(nextAdventure.id);
          }}
          className="cursor-pointer group p-6 rounded-2xl bg-[#E8DFCA]/55 border border-[#243D2C]/15 hover:border-[#243D2C] transition-all flex items-center justify-between gap-4"
        >
          <div>
            <span className="text-xs uppercase tracking-widest text-[#806044] font-semibold">
              Next Trail Dispatch
            </span>
            <h2 className="font-editorial text-2xl font-semibold text-[#243D2C] group-hover:text-[#806044] transition-colors mt-1">
              {nextAdventure.title}
            </h2>
          </div>
          <Icon name="arrowRight" className="w-5 h-5 text-[#243D2C] shrink-0 group-hover:translate-x-1 transition-transform" />
        </div>
      )}
    </article>
  );
}

/* ============================================================================
   PAGE 3: CAMP & KITCHEN + DEDICATED RECIPE VIEW
   ============================================================================ */
function CampKitchenPage({ onSelectRecipe }) {
  const [filterType, setFilterType] = useState('All');

  const types = ['All', 'Campfire Recipes', 'Backpacking Meals', 'Outdoor Cooking', 'Campsite Setups'];

  const filteredItems =
    filterType === 'All'
      ? RECIPES_AND_CAMP
      : RECIPES_AND_CAMP.filter((item) => item.type === filterType);

  return (
    <div className="animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-3xl mb-12">
        <span className="text-xs uppercase tracking-[0.25em] text-[#806044] font-semibold">
          Backcountry Provisions & Shelter Craft
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-[#243D2C] mt-2 mb-4">
          Camp & Kitchen
        </h1>
        <p className="text-[#243D2C]/80 text-base sm:text-lg leading-relaxed">
          From cast-iron garlic flatbreads blistered over hardwood coals to ultralight trail ramen
          and rain-proof tarp kitchen setups. Click any card to open its dedicated recipe & setup page.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pb-8 mb-10 border-b border-[#243D2C]/15">
        {types.map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              filterType === type
                ? 'bg-[#243D2C] text-[#F7F5ED]'
                : 'bg-[#E8DFCA]/70 text-[#243D2C] hover:bg-[#E8DFCA]'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectRecipe(item.id)}
            className="group cursor-pointer bg-white/85 rounded-2xl overflow-hidden border border-[#243D2C]/10 hover:border-[#806044]/40 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#806044] text-[#F7F5ED] text-xs font-medium shadow-sm">
                {item.type}
              </span>
            </div>

            <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#647653] font-medium mb-2">
                  <span className="flex items-center gap-1">
                    <Icon name="clock" className="w-3.5 h-3.5" /> Prep: {item.prepTime}
                  </span>
                  <span>•</span>
                  <span>Cook: {item.cookTime}</span>
                  <span>•</span>
                  <span>{item.heatSource}</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#243D2C] group-hover:text-[#806044] transition-colors mb-3">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base text-[#243D2C]/75 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#243D2C]/10 flex items-center justify-between text-xs font-semibold text-[#243D2C]">
                <span>{item.ingredients.length} Provisions / Items</span>
                <span className="inline-flex items-center gap-1 text-[#806044] group-hover:translate-x-1 transition-transform">
                  Open Recipe Page <Icon name="arrowRight" className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-[#243D2C] text-[#F7F5ED] p-8 sm:p-12">
        <div className="max-w-2xl mb-8">
          <span className="text-xs uppercase tracking-[0.25em] text-[#A3B18A] font-semibold">
            Field Kit Philosophy
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold mt-2">
            Backcountry Kitchen Essentials
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Heat & Ember Control',
              detail: 'Folding titanium wood stove for twigs plus a compact piezo canister burner for wet mornings.',
            },
            {
              title: 'Cookware Trio',
              detail: '750ml titanium pot, seasoned 8-inch carbon steel skillet, and long-handled spork.',
            },
            {
              title: 'Water & Brew',
              detail: '0.1-micron hollow-fiber squeeze filter, collapsible dripper, and airtight coffee canister.',
            },
            {
              title: 'Leave No Trace',
              detail: 'Silicone scraper, biodegradable soap used 60m from streams, and odor-proof pack-out bags.',
            },
          ].map((kit, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#F7F5ED]/10 border border-[#F7F5ED]/15">
              <h3 className="font-editorial text-xl font-semibold text-[#E8DFCA] mb-2">
                {kit.title}
              </h3>
              <p className="text-sm text-[#F7F5ED]/80 leading-relaxed">{kit.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecipeDetailPage({ recipe, checkedIngredients, onToggleIngredient, onBack, onSelectRecipe, onCopyLink, copiedLink }) {
  const currentIdx = RECIPES_AND_CAMP.findIndex((r) => r.id === recipe.id);
  const nextRecipe = RECIPES_AND_CAMP[(currentIdx + 1) % RECIPES_AND_CAMP.length];

  return (
    <article className="animate-fade-in max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8DFCA]/80 hover:bg-[#E8DFCA] text-sm font-medium text-[#243D2C] transition-colors"
        >
          <Icon name="arrowLeft" className="w-4 h-4" />
          Back to Camp & Kitchen
        </button>

        <button
          onClick={onCopyLink}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-[#243D2C]/15 hover:border-[#243D2C] text-xs font-semibold text-[#243D2C] transition-colors"
        >
          <Icon name="share" className="w-3.5 h-3.5" />
          {copiedLink ? 'Recipe Link Copied!' : 'Copy Recipe Link'}
        </button>
      </div>

      <span className="text-xs uppercase tracking-widest text-[#806044] font-semibold">
        {recipe.type} • {recipe.heatSource} • {recipe.servings}
      </span>

      <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-[#243D2C] mt-1 mb-4">
        {recipe.title}
      </h1>

      <p className="text-[#243D2C]/80 text-base sm:text-lg leading-relaxed mb-8">
        {recipe.description}
      </p>

      <div className="rounded-3xl overflow-hidden h-72 sm:h-[420px] shadow-md mb-10">
        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        <div className="md:col-span-5 bg-[#E8DFCA]/65 p-6 rounded-2xl border border-[#243D2C]/10 h-fit">
          <h2 className="font-editorial text-2xl font-semibold mb-2">Provisions Checklist</h2>
          <p className="text-xs text-[#647653] mb-4">Tap items as you pack or prep:</p>
          <ul className="space-y-2.5">
            {recipe.ingredients.map((ing, idx) => {
              const checked = !!checkedIngredients[`${recipe.id}-${idx}`];
              return (
                <li
                  key={idx}
                  onClick={() => onToggleIngredient(recipe.id, idx)}
                  className={`cursor-pointer text-sm flex items-start gap-2.5 p-2.5 rounded-lg transition-colors ${
                    checked
                      ? 'line-through text-[#243D2C]/45 bg-[#F7F5ED]/50'
                      : 'text-[#243D2C] hover:bg-[#F7F5ED]/80'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {}}
                    className="mt-1 accent-[#243D2C]"
                  />
                  <span>{ing}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="md:col-span-7">
          <h2 className="font-editorial text-3xl font-semibold mb-5">Camp Method</h2>
          <ol className="space-y-5">
            {recipe.steps.map((step, idx) => (
              <li key={idx} className="flex gap-4 text-sm sm:text-base leading-relaxed">
                <span className="w-7 h-7 rounded-full bg-[#243D2C] text-[#F7F5ED] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-[#243D2C]/85">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {nextRecipe && nextRecipe.id !== recipe.id && (
        <div
          onClick={() => onSelectRecipe(nextRecipe.id)}
          className="cursor-pointer group p-6 rounded-2xl bg-[#E8DFCA]/55 border border-[#243D2C]/15 hover:border-[#243D2C] transition-all flex items-center justify-between gap-4"
        >
          <div>
            <span className="text-xs uppercase tracking-widest text-[#806044] font-semibold">
              Next Camp Entry
            </span>
            <h2 className="font-editorial text-2xl font-semibold text-[#243D2C] group-hover:text-[#806044] transition-colors mt-1">
              {nextRecipe.title}
            </h2>
          </div>
          <Icon name="arrowRight" className="w-5 h-5 text-[#243D2C] shrink-0 group-hover:translate-x-1 transition-transform" />
        </div>
      )}
    </article>
  );
}

/* ============================================================================
   PAGE 4: PHOTOGRAPHY
   ============================================================================ */
function PhotographyPage({ onOpenLightbox }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Mountains & Landscapes',
    'Forests & Trails',
    'Camping Moments',
    'Sunrises & Sunsets',
    'Rivers & Waterfalls',
    'Wildlife & Nature',
  ];

  const filteredPhotos =
    selectedCategory === 'All'
      ? PHOTOGRAPHS
      : PHOTOGRAPHS.filter((p) => p.category === selectedCategory);

  return (
    <div className="animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-3xl mb-10">
        <span className="text-xs uppercase tracking-[0.25em] text-[#806044] font-semibold">
          Visual Archive
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-[#243D2C] mt-2 mb-4">
          Nature & Landscape Photography
        </h1>
        <p className="text-[#243D2C]/80 text-base sm:text-lg leading-relaxed">
          Natural light, quiet weather, and unhurried moments in the wild. Click any photograph to
          inspect fullscreen with camera notes and keyboard navigation.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pb-8 mb-10 border-b border-[#243D2C]/15">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-[#243D2C] text-[#F7F5ED]'
                : 'bg-[#E8DFCA]/70 text-[#243D2C] hover:bg-[#E8DFCA]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredPhotos.map((photo, index) => (
          <figure
            key={photo.id}
            onClick={() => onOpenLightbox(filteredPhotos, index)}
            className="break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer bg-[#243D2C] shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <img
              src={photo.url}
              alt={photo.title}
              loading="lazy"
              className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#243D2C]/90 via-[#243D2C]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-[#F7F5ED]">
              <span className="text-[11px] uppercase tracking-widest text-[#A3B18A] font-semibold mb-1">
                {photo.category}
              </span>
              <figcaption className="font-editorial text-2xl font-medium leading-tight mb-1">
                {photo.title}
              </figcaption>
              <p className="text-xs text-[#E8DFCA]/90 mb-2">{photo.location}</p>
              <span className="inline-block text-[11px] font-mono text-[#F7F5ED]/75 bg-[#243D2C]/70 px-2.5 py-1 rounded w-fit">
                {photo.camera}
              </span>
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   PAGE 5: CREATIVE CORNER + DEDICATED ARTWORK VIEW
   ============================================================================ */
function CreativeCornerPage({ onSelectArt }) {
  const [selectedMedium, setSelectedMedium] = useState('All');

  const mediums = ['All', 'Paintings', 'Nature Sketches', 'Landscape Art', 'Creative Projects'];

  const filteredArt =
    selectedMedium === 'All'
      ? ARTWORKS
      : ARTWORKS.filter((art) => art.category === selectedMedium);

  return (
    <div className="animate-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-3xl mb-12">
        <span className="text-xs uppercase tracking-[0.25em] text-[#806044] font-semibold">
          Plein Air & Studio Works
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold text-[#243D2C] mt-2 mb-4">
          Creative Corner
        </h1>
        <p className="text-[#243D2C]/80 text-base sm:text-lg leading-relaxed">
          Nature-inspired paintings, trailside botanical sketches, landscape studies, and
          illustrated field maps. Select any piece to open its dedicated artwork & studio page.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pb-8 mb-10 border-b border-[#243D2C]/15">
        {mediums.map((med) => (
          <button
            key={med}
            onClick={() => setSelectedMedium(med)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              selectedMedium === med
                ? 'bg-[#243D2C] text-[#F7F5ED]'
                : 'bg-[#E8DFCA]/70 text-[#243D2C] hover:bg-[#E8DFCA]'
            }`}
          >
            {med}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        {filteredArt.map((art) => (
          <div
            key={art.id}
            onClick={() => onSelectArt(art.id)}
            className="group cursor-pointer bg-[#E8DFCA]/45 rounded-3xl p-5 sm:p-7 border border-[#243D2C]/10 hover:border-[#243D2C]/30 transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col"
          >
            <div className="relative h-80 rounded-2xl overflow-hidden bg-white shadow-inner mb-6">
              <img
                src={art.image}
                alt={art.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#F7F5ED]/95 text-[#243D2C] text-xs font-semibold shadow-sm">
                {art.category}
              </span>
            </div>

            <div className="flex-grow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-[#647653] font-medium mb-1">
                  <span>{art.medium}</span>
                  <span>{art.year}</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#243D2C] group-hover:text-[#806044] transition-colors mb-3">
                  {art.title}
                </h2>
                <p className="text-sm sm:text-base text-[#243D2C]/80 leading-relaxed mb-4">
                  {art.inspiration}
                </p>
              </div>

              <div className="pt-4 border-t border-[#243D2C]/10 flex items-center justify-between text-xs font-semibold text-[#806044]">
                <span>Size: {art.dimensions}</span>
                <span className="inline-flex items-center gap-1 text-[#243D2C]">
                  Open Artwork Page <Icon name="arrowRight" className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-[#E8DFCA]/70 border border-[#243D2C]/15 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <span className="text-xs uppercase tracking-[0.22em] text-[#806044] font-semibold">
            Behind the Scenes
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#243D2C] mt-1 mb-4">
            What Rides in My Trail Sketchbook Pouch
          </h2>
          <p className="text-sm sm:text-base text-[#243D2C]/80 leading-relaxed mb-6">
            Painting outdoors means packing light enough to carry up a 1,000-meter climb while
            keeping pigments vibrant and paper dry. Every field study begins with 15 minutes of
            quiet observation before a single brushstroke touches the page.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-medium text-[#243D2C]">
            <div className="p-3 rounded-xl bg-[#F7F5ED]">300gsm Cold-Press Block</div>
            <div className="p-3 rounded-xl bg-[#F7F5ED]">Brass 12-Pan Watercolor Box</div>
            <div className="p-3 rounded-xl bg-[#F7F5ED]">Waterproof Sepia Fountain Pen</div>
            <div className="p-3 rounded-xl bg-[#F7F5ED]">Collapsible Travel Sable Brush</div>
            <div className="p-3 rounded-xl bg-[#F7F5ED]">Mini Sea Sponge & Bulldog Clips</div>
            <div className="p-3 rounded-xl bg-[#F7F5ED]">Refillable Water Brush Pen</div>
          </div>
        </div>
        <div className="lg:col-span-5">
          <img
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80"
            alt="Watercolor brushes and journal"
            className="w-full h-64 sm:h-72 object-cover rounded-2xl shadow-md"
          />
        </div>
      </div>
    </div>
  );
}

function ArtworkDetailPage({ artwork, onBack, onSelectArt, onCopyLink, copiedLink }) {
  const currentIdx = ARTWORKS.findIndex((a) => a.id === artwork.id);
  const nextArt = ARTWORKS[(currentIdx + 1) % ARTWORKS.length];

  return (
    <article className="animate-fade-in max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8DFCA]/80 hover:bg-[#E8DFCA] text-sm font-medium text-[#243D2C] transition-colors"
        >
          <Icon name="arrowLeft" className="w-4 h-4" />
          Back to Creative Corner
        </button>

        <button
          onClick={onCopyLink}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-[#243D2C]/15 hover:border-[#243D2C] text-xs font-semibold text-[#243D2C] transition-colors"
        >
          <Icon name="share" className="w-3.5 h-3.5" />
          {copiedLink ? 'Artwork Link Copied!' : 'Copy Artwork Link'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
        <div className="lg:col-span-7 bg-[#E8DFCA]/65 rounded-3xl p-4 sm:p-6 border border-[#243D2C]/10">
          <img
            src={artwork.image}
            alt={artwork.title}
            className="w-full max-h-[75vh] object-cover rounded-2xl shadow-md"
          />
        </div>

        <div className="lg:col-span-5">
          <span className="text-xs uppercase tracking-widest text-[#806044] font-semibold">
            {artwork.category} • {artwork.year}
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#243D2C] mt-1 mb-3">
            {artwork.title}
          </h1>
          <p className="text-xs text-[#647653] font-medium mb-6">
            {artwork.medium} • {artwork.dimensions}
          </p>

          <div className="space-y-6">
            <div>
              <h2 className="text-xs uppercase tracking-wider font-bold text-[#243D2C] mb-1.5">
                Field Inspiration
              </h2>
              <p className="text-sm sm:text-base text-[#243D2C]/85 leading-relaxed">
                {artwork.inspiration}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#E8DFCA]/75 border border-[#243D2C]/10">
              <h2 className="text-xs uppercase tracking-wider font-bold text-[#806044] mb-1.5">
                Behind the Scenes & Technique
              </h2>
              <p className="text-sm sm:text-base text-[#243D2C]/85 leading-relaxed">
                {artwork.behindTheScenes}
              </p>
            </div>
          </div>
        </div>
      </div>

      {nextArt && nextArt.id !== artwork.id && (
        <div
          onClick={() => onSelectArt(nextArt.id)}
          className="cursor-pointer group p-6 rounded-2xl bg-[#E8DFCA]/55 border border-[#243D2C]/15 hover:border-[#243D2C] transition-all flex items-center justify-between gap-4"
        >
          <div>
            <span className="text-xs uppercase tracking-widest text-[#806044] font-semibold">
              Next Studio Piece
            </span>
            <h2 className="font-editorial text-2xl font-semibold text-[#243D2C] group-hover:text-[#806044] transition-colors mt-1">
              {nextArt.title}
            </h2>
          </div>
          <Icon name="arrowRight" className="w-5 h-5 text-[#243D2C] shrink-0 group-hover:translate-x-1 transition-transform" />
        </div>
      )}
    </article>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
      <div className="rounded-3xl bg-[#E8DFCA] border border-[#243D2C]/15 p-8 sm:p-14 text-center shadow-sm">
        <span className="text-xs uppercase tracking-[0.25em] text-[#806044] font-semibold">
          Letters from the Trail
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-[#243D2C] mt-2 mb-4">
          Join the Field Notes Dispatch
        </h2>
        <p className="max-w-xl mx-auto text-sm sm:text-base text-[#243D2C]/80 leading-relaxed mb-8">
          Occasional dispatches featuring new trail routes, campfire recipes, high-resolution
          wallpapers, and studio watercolor releases. No noise—only wild inspiration.
        </p>

        {status === 'subscribed' ? (
          <div className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-[#243D2C] text-[#F7F5ED] text-sm font-medium animate-fade-in">
            <Icon name="check" className="w-5 h-5 text-[#A3B18A]" />
            <span>
              Welcome to TheSCAYWay! (Demo preview mode — connect Mailchimp, ConvertKit, or Buttondown
              in production.)
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@wilderness.com"
              aria-label="Email address"
              className="flex-grow px-5 py-3.5 rounded-full bg-[#F7F5ED] border border-[#243D2C]/20 text-sm text-[#243D2C] placeholder:text-[#243D2C]/45 focus:outline-none focus:border-[#243D2C]"
            />
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-[#243D2C] text-[#F7F5ED] font-semibold text-sm hover:bg-[#647653] transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Subscribe</span>
              <Icon name="send" className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="bg-[#243D2C] text-[#F7F5ED] border-t border-[#F7F5ED]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F7F5ED]/15">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-full bg-[#A3B18A]/20 flex items-center justify-center">
                <Icon name="compass" className="w-5 h-5 text-[#A3B18A]" />
              </span>
              <span className="font-editorial text-2xl font-bold tracking-tight">TheSCAYWay</span>
            </div>
            <p className="font-editorial italic text-xl text-[#E8DFCA] mb-3">
              “Find Your Way. Follow the Wild.”
            </p>
            <p className="text-sm text-[#F7F5ED]/70 max-w-sm leading-relaxed">
              An outdoor adventure journal, campfire kitchen notebook, photography portfolio, and
              creative art collection built for lovers of wild landscapes.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#A3B18A] font-semibold mb-4">
              Explore Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F5ED]/80">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#A3B18A] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#A3B18A] font-semibold mb-4">
              Follow the Journey
            </h3>
            <div className="flex flex-wrap items-center gap-3 mb-5 text-xs">
              <a
                href={SITE_META.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-full bg-[#F7F5ED]/10 hover:bg-[#A3B18A] hover:text-[#243D2C] transition-colors"
              >
                Instagram
              </a>
              <a
                href={SITE_META.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-full bg-[#F7F5ED]/10 hover:bg-[#A3B18A] hover:text-[#243D2C] transition-colors"
              >
                YouTube
              </a>
              <a
                href={SITE_META.socials.pinterest}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-full bg-[#F7F5ED]/10 hover:bg-[#A3B18A] hover:text-[#243D2C] transition-colors"
              >
                Pinterest
              </a>
            </div>
            <p className="text-xs text-[#F7F5ED]/60 leading-relaxed">
              Leave No Trace • Pack In, Pack Out • Tread Lightly
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F7F5ED]/60 gap-4">
          <p>© {new Date().getFullYear()} TheSCAYWay. Created by Sofia Soledad.</p>
          <p>Crafted with earthy tones & mountain air.</p>
        </div>
      </div>
    </footer>
  );
}

function PhotoLightbox({ items, currentIndex, onClose, onPrev, onNext }) {
  const photo = items[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#18291E]/95 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
      >
        <Icon name="x" className="w-6 h-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous photo"
        className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
      >
        <Icon name="chevronLeft" className="w-6 h-6" />
      </button>

      <div
        className="max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.url}
          alt={photo.title}
          className="max-h-[75vh] w-auto rounded-xl shadow-2xl object-contain"
        />
        <div className="mt-5 text-center text-[#F7F5ED] max-w-2xl">
          <span className="text-xs uppercase tracking-[0.2em] text-[#A3B18A]">
            {photo.category} • {photo.location} ({currentIndex + 1} of {items.length})
          </span>
          <h3 className="font-editorial text-2xl sm:text-3xl font-medium mt-1">{photo.title}</h3>
          <p className="text-sm text-[#E8DFCA]/85 mt-1">{photo.caption}</p>
          <p className="text-xs font-mono text-[#A3B18A] mt-2">{photo.camera}</p>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next photo"
        className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
      >
        <Icon name="chevronRight" className="w-6 h-6" />
      </button>
    </div>
  );
}
