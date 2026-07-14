import { useRef, useState, useEffect, useCallback } from 'react';
import { FiPlay, FiChevronLeft, FiChevronRight, FiUser, FiClock, FiX } from 'react-icons/fi';

const CARD_WIDTH = 380;
const CARD_GAP = 24;
const CARD_MIN_WIDTH = 280;

export default function VideoCarousel({ videos }) {
  const scrollerRef = useRef(null);
  const cardRefs = useRef({});
  const videoRefs = useRef({});
  const [activeId, setActiveId] = useState(videos[0]?.id ?? null);
  const [expandedVideo, setExpandedVideo] = useState(null);
  const [cardWidth, setCardWidth] = useState(CARD_WIDTH);

  // Whichever card sits closest to the scroller's horizontal center is "active"
  const updateActive = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const rect = scroller.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    let closestId = null;
    let closestDist = Infinity;
    videos.forEach((v) => {
      const el = cardRefs.current[v.id];
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - center);
      if (dist < closestDist) { closestDist = dist; closestId = v.id; }
    });
    if (closestId !== null) setActiveId(closestId);
  }, [videos]);

  useEffect(() => {
    const updateCardWidth = () => {
      if (typeof window === 'undefined') return;
      const nextWidth = Math.min(Math.max(window.innerWidth * 0.86, CARD_MIN_WIDTH), CARD_WIDTH);
      setCardWidth(nextWidth);
    };

    updateCardWidth();
    window.addEventListener('resize', updateCardWidth);

    const scroller = scrollerRef.current;
    if (!scroller) return;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateActive);
    };
    scroller.addEventListener('scroll', onScroll, { passive: true });
    updateActive();
    return () => {
      window.removeEventListener('resize', updateCardWidth);
      scroller.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [updateActive]);

  // Autoplay the centered card, pause the rest
  useEffect(() => {
    videos.forEach((v) => {
      const vid = videoRefs.current[v.id];
      if (!vid) return;
      if (v.id === activeId) vid.play().catch(() => {});
      else { vid.pause(); vid.currentTime = 0; }
    });
  }, [activeId, videos]);

  const scrollByCard = (dir) => {
    scrollerRef.current?.scrollBy({ left: dir * (cardWidth + CARD_GAP), behavior: 'smooth' });
  };

  const scrollToCard = (id) => {
    const el = cardRefs.current[id];
    const scroller = scrollerRef.current;
    if (!el || !scroller) return;
    scroller.scrollTo({
      left: el.offsetLeft - (scroller.clientWidth - el.clientWidth) / 2,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative">
      <button onClick={() => scrollByCard(-1)} aria-label="Previous video"
        className="hidden md:flex absolute left-2 md:-left-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 items-center justify-center
                   rounded-full bg-[#0A0A0A]/90 border border-[#76B900]/30 text-[#76B900]
                   hover:border-[#76B900] hover:shadow-[0_0_15px_#76B90055] transition-all">
        <FiChevronLeft size={18} />
      </button>
      <button onClick={() => scrollByCard(1)} aria-label="Next video"
        className="hidden md:flex absolute right-2 md:-right-4 top-[42%] -translate-y-1/2 z-20 w-10 h-10 items-center justify-center
                   rounded-full bg-[#0A0A0A]/90 border border-[#76B900]/30 text-[#76B900]
                   hover:border-[#76B900] hover:shadow-[0_0_15px_#76B90055] transition-all">
        <FiChevronRight size={18} />
      </button>

      <div
        ref={scrollerRef}
        className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 px-4 md:px-0 hide-scrollbar"
        style={{
          scrollPaddingLeft: `calc(50% - ${cardWidth / 2}px)`,
          scrollPaddingRight: `calc(50% - ${cardWidth / 2}px)`,
        }}
      >
        <div className="shrink-0" style={{ width: `calc(50% - ${cardWidth / 2}px)` }} />

        {videos.map((video) => {
          const active = video.id === activeId;
          return (
            <div
              key={video.id}
              ref={(el) => (cardRefs.current[video.id] = el)}
              onClick={() => (active ? setExpandedVideo(video) : scrollToCard(video.id))}
              className="relative shrink-0 snap-center cursor-pointer transition-all duration-500"
              style={{
                width: cardWidth,
                maxWidth: 'calc(100vw - 2rem)',
                transform: active ? 'scale(1)' : 'scale(0.88)',
                opacity: active ? 1 : 0.45,
              }}
            >
              {/* Green frame around all four sides */}
              <div
                className="absolute -inset-[3px] rounded-md pointer-events-none z-10 transition-all duration-500"
                style={{
                  border: `2px solid ${active ? '#76B900' : 'rgba(118,185,0,0.3)'}`,
                  boxShadow: active ? '0 0 25px #76B90066, 0 0 60px #76B90022' : 'none',
                }}
              />

              <div className="relative overflow-hidden rounded-sm bg-[#111111]">
                <div className="relative w-full aspect-video bg-[#0A0A0A]">
                  <video
                    ref={(el) => (videoRefs.current[video.id] = el)}
                    src={video.src}
                    poster={video.poster}
                    muted loop playsInline preload="metadata"
                    className="w-full h-full object-cover"
                  />
                  {!active && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#0A0A0A]/40">
                      <div className="w-12 h-12 rounded-full bg-[#0A0A0A]/70 border border-[#76B900]/40 flex items-center justify-center">
                        <FiPlay size={16} className="text-[#76B900] ml-0.5" />
                      </div>
                    </div>
                  )}
                  {active && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-sm bg-[#0A0A0A]/80 border border-[#76B900]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#76B900] animate-pulse" />
                      <span className="font-mono text-[10px] text-[#76B900]">PLAYING</span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="font-mono text-[10px] px-2 py-1 rounded-sm bg-[#0A0A0A]/80 border border-[#76B900]/20 text-[#76B900]">
                      {video.category}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-white text-sm mb-1 truncate">{video.title}</h3>
                  <p className="text-xs text-[#606060] leading-relaxed mb-3 line-clamp-2">{video.description}</p>
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#606060]">
                    <span className="flex items-center gap-1"><FiUser size={10} className="text-[#76B900]" />{video.client}</span>
                    <span className="flex items-center gap-1"><FiClock size={10} className="text-[#76B900]" />{video.duration}</span>
                    <span className="text-[#404040]">{video.year}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="shrink-0" style={{ width: `calc(50% - ${cardWidth / 2}px)` }} />
      </div>

      {/* Expanded fullscreen playback */}
      {expandedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          style={{ backdropFilter: 'blur(24px) saturate(1.4) brightness(0.45)', background: 'rgba(10,10,10,0.55)' }}
          onClick={() => setExpandedVideo(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{ boxShadow: '0 0 0 1.5px #76B900, 0 0 60px #76B90055', background: 'rgba(10,10,10,0.92)' }}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#76B900]/20 bg-[#0D0D0D]/80">
              <span className="font-bold text-white text-sm">{expandedVideo.title}</span>
              <button
                onClick={() => setExpandedVideo(null)}
                className="w-8 h-8 flex items-center justify-center rounded-sm border border-[#1E1E1E] text-[#606060]
                           hover:border-[#76B900]/50 hover:text-[#76B900] transition-all duration-200"
              >
                <FiX size={16} />
              </button>
            </div>
            <video src={expandedVideo.src} poster={expandedVideo.poster} controls autoPlay
              className="w-full aspect-video bg-black" />
          </div>
        </div>
      )}
    </div>
  );
}
