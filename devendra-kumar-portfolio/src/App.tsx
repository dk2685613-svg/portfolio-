import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Youtube, 
  Linkedin, 
  Send, 
  X, 
  Scissors, 
  Play, 
  Trash2
} from 'lucide-react';

// Adobe style helper
const getAdobeStyle = (type: string) => {
  switch (type) {
    case 'Pr':
      return {
        bg: 'rgba(20, 11, 38, 0.85)',
        border: 'border-[#ea77ff]',
        text: 'text-[#ea77ff]',
        shadow: 'shadow-[0_0_15px_rgba(234,119,255,0.4)]',
        glow: 'rgba(234,119,255,0.6)',
        fullName: 'Premiere Pro'
      };
    case 'Ae':
      return {
        bg: 'rgba(16, 9, 32, 0.85)',
        border: 'border-[#cf96fd]',
        text: 'text-[#cf96fd]',
        shadow: 'shadow-[0_0_15px_rgba(207,150,253,0.4)]',
        glow: 'rgba(207,150,253,0.6)',
        fullName: 'After Effects'
      };
    case 'Ps':
      return {
        bg: 'rgba(0, 30, 54, 0.85)',
        border: 'border-[#31a8ff]',
        text: 'text-[#31a8ff]',
        shadow: 'shadow-[0_0_15px_rgba(49,168,255,0.4)]',
        glow: 'rgba(49,168,255,0.6)',
        fullName: 'Photoshop'
      };
    case 'Ai':
      return {
        bg: 'rgba(51, 28, 0, 0.85)',
        border: 'border-[#ff9a00]',
        text: 'text-[#ff9a00]',
        shadow: 'shadow-[0_0_15px_rgba(255,154,0,0.4)]',
        glow: 'rgba(255,154,0,0.6)',
        fullName: 'Illustrator'
      };
    case 'Au':
      return {
        bg: 'rgba(0, 46, 27, 0.85)',
        border: 'border-[#00e5a3]',
        text: 'text-[#00e5a3]',
        shadow: 'shadow-[0_0_15px_rgba(0,229,163,0.4)]',
        glow: 'rgba(0,229,163,0.6)',
        fullName: 'Audition'
      };
    case 'Me':
      return {
        bg: 'rgba(16, 37, 23, 0.85)',
        border: 'border-[#3af56a]',
        text: 'text-[#3af56a]',
        shadow: 'shadow-[0_0_15px_rgba(58,245,106,0.4)]',
        glow: 'rgba(58,245,106,0.6)',
        fullName: 'Media Encoder'
      };
    case 'capcut':
      return {
        bg: 'rgba(17, 17, 17, 0.9)',
        border: 'border-white',
        text: 'text-white',
        shadow: 'shadow-[0_0_15px_rgba(255,255,255,0.3)]',
        glow: 'rgba(255,255,255,0.5)',
        fullName: 'CapCut Pro'
      };
    default:
      return {
        bg: 'rgba(30, 30, 30, 0.85)',
        border: 'border-gray-400',
        text: 'text-white',
        shadow: 'shadow-md',
        glow: 'rgba(255,255,255,0.2)',
        fullName: 'Tool'
      };
  }
};

interface StickyNote {
  id: string;
  text: string;
  author: string;
  color: string;
  rotate: number;
}

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [tiltStyles, setTiltStyles] = useState<{ [key: number]: string }>({});
  const [skillRotations, setSkillRotations] = useState<{ [key: number]: number }>({});
  const [stickyNotes, setStickyNotes] = useState<StickyNote[]>([]);
  const [noteText, setNoteText] = useState('');
  const [noteAuthor, setNoteAuthor] = useState('');
  const [noteColor, setNoteColor] = useState('#fff9c4'); // Yellow sticker default
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initial mount load
  useEffect(() => {
    setMounted(true);
    // Load persisted configurations
    const savedAvatar = localStorage.getItem('devendra_avatar');
    if (savedAvatar) {
      setAvatarUrl(savedAvatar);
    }
    
    const savedNotes = localStorage.getItem('devendra_notes');
    if (savedNotes) {
      setStickyNotes(JSON.parse(savedNotes));
    } else {
      // Seed initial sticky notes
      const initialNotes: StickyNote[] = [
        {
          id: '1',
          text: 'DK did an AMAZING job sync editing our cinematic drone intro. Rhythmic cuts were top! ⚡',
          author: 'Alex - Director',
          color: '#e2f0cb', // light green
          rotate: -3
        },
        {
          id: '2',
          text: 'Love the sketchbook design! Keep rocking Premiere Pro & After Effects bro!',
          author: 'Aman S.',
          color: '#ffb3ba', // light pink
          rotate: 4
        }
      ];
      setStickyNotes(initialNotes);
      localStorage.setItem('devendra_notes', JSON.stringify(initialNotes));
    }
  }, []);

  // Handle Photo upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const result = uploadEvent.target?.result as string;
        setAvatarUrl(result);
        localStorage.setItem('devendra_avatar', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const removeAvatar = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAvatarUrl(null);
    localStorage.removeItem('devendra_avatar');
  };

  // Generate background drifting Adobe icons (36 total)
  const floatingIcons = useMemo(() => {
    if (!mounted) return [];
    const types: ('Pr' | 'Ae' | 'Ps' | 'Ai' | 'Au' | 'Me')[] = ['Pr', 'Ae', 'Ps', 'Ai', 'Au', 'Me'];
    return Array.from({ length: 36 }).map((_, i) => {
      const type = types[i % types.length];
      const left = (i * 2.7) + (Math.random() * 2); // Spread across screen width
      const delay = Math.random() * -20; // Spread times immediately on load
      const duration = Math.random() * 10 + 9; // 9s to 19s duration
      const driftX = Math.random() * 80 - 40; // -40px to +40px drift
      const driftRot = Math.random() * 120 - 60; // rotation drift
      const scale = parseFloat((Math.random() * 0.35 + 0.7).toFixed(2)); // scale range
      const blur = Math.floor(Math.random() * 2); // 0 to 1 px blur
      return {
        id: i,
        type,
        left: `${left}%`,
        delay: `${delay}s`,
        duration: `${duration}s`,
        driftX: `${driftX}px`,
        driftRot: `${driftRot}deg`,
        scale,
        blur,
      };
    });
  }, [mounted]);

  // Project List (5 Projects - First spans full width)
  const projects = [
    {
      id: 1,
      title: 'Cinematic Travel Reel - Raipur Heritage',
      description: 'Stunning dynamic grading, 4K velocity motion, & perfect sound design.',
      emoji: '🎬',
      type: 'Cinematic',
      gradient: 'from-amber-600 via-rose-600 to-indigo-900',
      label: 'Featured Direct Edit',
      year: '2026'
    },
    {
      id: 2,
      title: 'Vibe Beatdrop Music Video',
      description: 'Lyrical tracking, seamless transitions & chromatic aberration beats.',
      emoji: '🎵',
      type: 'Music',
      gradient: 'from-fuchsia-600 to-purple-900',
      label: 'Audio Match Edit',
      year: '2026'
    },
    {
      id: 3,
      title: 'Valorant Epic Flow Montage',
      description: '3D camera shaker, beat impact zooms, & sleek speed ramps.',
      emoji: '🎮',
      type: 'Gaming',
      gradient: 'from-cyan-600 to-emerald-950',
      label: 'Gaming Reel',
      year: '2025'
    },
    {
      id: 4,
      title: 'Sleek Corporate Brand Promo',
      description: 'Clean lower thirds, minimalistic slides, & pristine audio cleanups.',
      emoji: '💼',
      type: 'Commercial',
      gradient: 'from-slate-700 to-slate-900',
      label: 'Agency Work',
      year: '2025'
    },
    {
      id: 5,
      title: 'ASMR Sound Design Experience',
      description: 'Multi-track layered foley sync & high precision verbal voiceover edits.',
      emoji: '🔊',
      type: 'Sound Design',
      gradient: 'from-blue-600 to-indigo-950',
      label: 'Sound Mastery',
      year: '2026'
    }
  ];

  // Mouse Move Tilt logic for thumbnails
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: number) => {
    if (window.innerWidth < 600) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 8; // Max 8 degrees Y axis
    const rotateX = -((y - centerY) / centerY) * 8; // Max 8 degrees X axis

    setTiltStyles(prev => ({
      ...prev,
      [id]: `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.03)`
    }));
  };

  const handleMouseLeave = (id: number) => {
    setTiltStyles(prev => ({
      ...prev,
      [id]: 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)'
    }));
  };

  // Skill tags rotation
  const handleSkillMouseEnter = (index: number) => {
    const randomRot = Math.random() * 12 - 6; // -6deg to +6deg
    setSkillRotations(prev => ({
      ...prev,
      [index]: randomRot
    }));
  };

  const handleSkillMouseLeave = (index: number) => {
    setSkillRotations(prev => ({
      ...prev,
      [index]: 0
    }));
  };

  const skillTags = [
    { text: 'Video Editing', bg: 'bg-rose-50 text-rose-700 border border-rose-200' },
    { text: 'Motion Graphics', bg: 'bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200' },
    { text: 'Visual Effects', bg: 'bg-purple-50 text-purple-700 border border-purple-200' },
    { text: 'Audio Sync', bg: 'bg-teal-50 text-teal-700 border border-teal-200' },
    { text: 'Social Content', bg: 'bg-sky-50 text-sky-700 border border-sky-300' },
    { text: 'Color Grading', bg: 'bg-amber-50 text-amber-700 border border-amber-300' },
    { text: '3D Animation', bg: 'bg-yellow-50 text-yellow-700 border border-yellow-300' },
    { text: 'Cinematic Reels', bg: 'bg-emerald-50 text-emerald-700 border border-emerald-300' },
    { text: 'Voiceover Edit', bg: 'bg-indigo-50 text-indigo-700 border border-indigo-200' }
  ];

  // Sticky note submission
  const addStickyNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim() || !noteAuthor.trim()) return;

    const newNote: StickyNote = {
      id: Date.now().toString(),
      text: noteText,
      author: noteAuthor,
      color: noteColor,
      rotate: Math.random() * 8 - 4 // -4deg to +4deg
    };

    const updatedNotes = [...stickyNotes, newNote];
    setStickyNotes(updatedNotes);
    localStorage.setItem('devendra_notes', JSON.stringify(updatedNotes));

    setNoteText('');
    setNoteAuthor('');
  };

  // Clear a specific note
  const handleDeleteNote = (id: string) => {
    const filtered = stickyNotes.filter(n => n.id !== id);
    setStickyNotes(filtered);
    localStorage.setItem('devendra_notes', JSON.stringify(filtered));
  };

  return (
    <div className="min-h-screen bg-blueprint relative overflow-x-hidden p-3 sm:p-6 md:p-12 flex flex-col items-center justify-start select-none">
      
      {/* Background Floating Adobe Icons Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {floatingIcons.map((icon) => {
          const style = getAdobeStyle(icon.type);
          return (
            <div
              key={icon.id}
              className="absolute animate-float rounded-xl border flex flex-col items-center justify-center pointer-events-none p-1 transition-all"
              style={{
                left: icon.left,
                width: '52px',
                height: '52px',
                backgroundColor: style.bg,
                borderColor: style.border,
                backdropFilter: `blur(${icon.blur}px)`,
                boxShadow: `0 4px 12px rgba(0, 0, 0, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.1)`,
                '--float-duration': icon.duration,
                '--float-delay': icon.delay,
                '--drift-x': icon.driftX,
                '--drift-rot': icon.driftRot,
                transform: `scale(${icon.scale})`,
                opacity: 0.82,
              } as React.CSSProperties}
            >
              <span className={`font-mono text-sm font-bold ${style.text}`}>
                {icon.type}
              </span>
              <span className="text-[6px] font-pixel text-gray-400 uppercase tracking-tighter">
                {icon.type === 'Pr' ? 'V-Edit' : icon.type === 'Ae' ? 'VFX' : icon.type === 'Ps' ? 'Image' : icon.type === 'Ai' ? 'Draw' : icon.type === 'Au' ? 'Sound' : 'Encode'}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Cork-board Container */}
      <div className="w-full max-w-[780px] z-10 flex flex-col relative items-stretch mt-6 mb-12">
        
        {/* Wooden Frame Wrapper Around the Board */}
        <div className="border-[12px] sm:border-[16px] border-[#5c3e21] rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] relative bg-cork p-2 sm:p-5">
          
          {/* Real corner Pins on Wood board */}
          <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-red-600 border-2 border-red-800 flex items-center justify-center pin-shadow z-50">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400 absolute top-0.5 left-0.5"></div>
            <div className="w-0.5 h-2.5 bg-gray-300 absolute transform rotate-12 -bottom-2 right-1 flex"></div>
          </div>
          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-red-600 border-2 border-red-800 flex items-center justify-center pin-shadow z-50">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400 absolute top-0.5 left-0.5"></div>
            <div className="w-0.5 h-2.5 bg-gray-300 absolute transform -rotate-12 -bottom-2 left-1 flex"></div>
          </div>

          {/* Wobbling Camera Emoji Decoration - Top Right Pin */}
          <div className="absolute -top-7 -right-4 z-40 bg-white/92 border-2 border-gray-100 rounded-full w-14 h-14 flex items-center justify-center shadow-lg animate-wobble cursor-grab">
            <span className="text-2xl">📷</span>
            {/* Pinned push-pin */}
            <div className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-red-600 border border-red-800"></div>
          </div>

          {/* ==========================================
              SECTION 1: TOP AREA (2-Column Grid)
              ========================================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            
            {/* LEFT COLUMN: Lanyard ID Card */}
            <div 
              className="bg-white rounded-2xl p-4 shadow-xl border border-gray-200/60 relative flex flex-col items-center justify-between transition-all duration-300 hover:rotate-0 hover:scale-[1.02] origin-top md:-rotate-2 animate-fade-up"
              style={{ '--init-rot': '-2deg' } as React.CSSProperties}
            >
              {/* Lanyard Top Latch clip */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                <div className="w-6 h-6 rounded-md bg-gray-500 border border-gray-600 flex items-center justify-center shadow-md">
                  <div className="w-3 h-1.5 rounded-sm bg-gray-700"></div>
                </div>
                <div className="w-1 h-3 bg-gray-400"></div>
              </div>

              {/* Clip Slot / Notch on ID card */}
              <div className="w-12 h-2.5 bg-gray-200 border border-gray-300 rounded-full mb-3 mt-1 shadow-inner"></div>

              {/* Avatar Picture Frame with Clickable Photo Upload option */}
              <div 
                onClick={triggerUpload}
                className="w-44 h-44 border-4 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50/40 rounded-xl flex flex-col items-center justify-center bg-gray-50 cursor-pointer overflow-hidden p-1 relative group transition-colors shadow-inner"
                title="Click to personalize with your photo"
              >
                {avatarUrl ? (
                  <>
                    <img 
                      src={avatarUrl} 
                      alt="Devendra Kumar" 
                      className="w-full h-full object-cover rounded-lg" 
                    />
                    <button 
                      onClick={removeAvatar}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-30"
                      title="Remove image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] py-1 text-center scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform font-mono">
                      Change Photo
                    </div>
                  </>
                ) : (
                  <div className="text-center p-3">
                    <span className="text-4xl block mb-2 group-hover:scale-110 transition-transform">🎬</span>
                    <p className="text-[10px] font-sans text-gray-500 font-semibold uppercase tracking-wider">my photo</p>
                    <p className="text-[8px] font-mono text-blue-500 mt-1 uppercase underline">Click to upload</p>
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handlePhotoUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>

              {/* Person's Cursive Blue Name */}
              <div className="text-center my-3">
                <h2 className="font-cursive text-3xl font-bold text-blue-600 tracking-wide leading-none mt-1">
                  Devendra Kumar
                </h2>
                <div className="h-0.5 w-16 bg-blue-300 mx-auto mt-1 rounded-full"></div>
              </div>

              {/* Contact Block with blue left-border */}
              <div className="w-full border-l-4 border-blue-500 bg-blue-50/50 p-2.5 rounded-r-lg flex flex-col gap-1.5 text-[11px] font-mono text-gray-700 select-text">
                <a 
                  href="tel:7723054591" 
                  className="flex items-center gap-1.5 hover:text-blue-600 transition-colors py-0.5"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span className="font-semibold">+91 77230-54591</span>
                </a>
                
                <a 
                  href="mailto:dk2686613@gmail.com" 
                  className="flex items-center gap-1.5 hover:text-blue-600 transition-colors py-0.5 break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span className="font-semibold leading-tight">dk2686613@gmail.com</span>
                </a>
                
                <div className="flex items-center gap-1.5 py-0.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span className="font-semibold uppercase">Raipur, Chhattisgarh</span>
                </div>
              </div>

              {/* ID Badge Pill Footer */}
              <div className="mt-4 bg-zinc-900 border border-zinc-800 rounded-full px-3 py-1 flex items-center justify-center gap-1.5 shadow-sm transform hover:scale-105 transition-transform">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-[10px] font-mono text-zinc-300 font-bold tracking-tight select-text">
                  @devendra_kumar__05
                </span>
              </div>
            </div>

            {/* RIGHT COLUMN: Intro Notebook Card */}
            <div 
              className="bg-ruled-paper rounded-2xl p-4 shadow-xl border border-orange-100 relative flex flex-col justify-between overflow-hidden transition-all duration-300 hover:rotate-0 hover:scale-[1.02] origin-top md:rotate-1 animate-fade-up"
              style={{ '--init-rot': '1deg', animationDelay: '0.15s' } as React.CSSProperties}
            >
              {/* Binder Holes overlay - left fringe */}
              <div className="absolute top-0 bottom-0 left-0.5 w-4 flex flex-col justify-around py-2 pointer-events-none z-10">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-[#dfccb7] rounded-full shadow-inner border border-[#c1ad97]"></div>
                ))}
              </div>

              {/* Pink vertical margin line of notepad */}
              <div className="absolute top-0 bottom-0 left-6 w-[1px] bg-rose-300/80 pointer-events-none z-10"></div>

              {/* Notebook Header text block */}
              <div className="pl-6 pt-1 select-text">
                <p className="font-cursive text-gray-500 text-lg font-bold leading-none mb-1">
                  Hi, I'm
                </p>
                <h1 className="font-sans text-[22px] sm:text-[25px] font-bold text-[#3a8fc4] leading-tight drop-shadow-[1.5px_1.5px_0px_rgba(0,0,0,0.85)] uppercase tracking-wide">
                  Devendra Kumar
                </h1>
                
                <div className="inline-flex items-center gap-1 bg-cyan-950/10 px-2 py-0.5 rounded-md mt-1 mb-3 border border-cyan-500/20">
                  <Scissors className="w-3 h-3 text-cyan-600 animate-pulse" />
                  <span className="text-[10px] font-mono font-bold tracking-widest text-[#00acc1] uppercase">
                    Video Editor & Content Creator
                  </span>
                </div>

                {/* Notebook Rules Body Paragraphs with exactly 28px ruled spacing */}
                <div className="text-xs text-gray-700 space-y-4 pt-1 mb-4 leading-7 font-sans">
                  <p className="indent-2 select-text font-medium text-gray-800">
                    Passionate about assembling raw footages into breathtaking visual experiences with precise beat synchronization, clean timing, and stunning flow.
                  </p>
                  <p className="select-text text-gray-800">
                    Armed with over <strong className="text-rose-500 font-bold border-b border-rose-200 bg-rose-50 px-1 rounded">1 year of professional experience</strong> editing premium reels, YouTube videos, and corporate commercials.
                  </p>
                  <p className="select-text text-gray-800">
                    Fully proficient in industry standard suites like <strong className="text-cyan-600 font-bold bg-cyan-50 px-1 rounded">Premiere Pro</strong> and <strong className="text-fuchsia-600 font-bold bg-fuchsia-15 px-1 rounded shadow-sm">After Effects</strong> to elevate details, sync, and transitions.
                  </p>
                </div>
              </div>

              {/* Social Pills row at bottom */}
              <div className="flex flex-wrap gap-2 pl-6 mt-4 pt-2 border-t border-gray-100">
                <a 
                  href="https://instagram.com/devendra_kumar__05" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-2.5 py-1 rounded-full text-[10px] font-mono font-bold transition-all shadow-md hover:-translate-y-1 hover:scale-105"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>

                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 rounded-full text-[10px] font-mono font-bold transition-all shadow-md hover:-translate-y-1 hover:scale-105"
                >
                  <Youtube className="w-3.5 h-3.5" />
                  <span>YouTube</span>
                </a>

                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-2.5 py-1 rounded-full text-[10px] font-mono font-bold transition-all shadow-md hover:-translate-y-1 hover:scale-105"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>

                <a 
                  href="https://wa.me/917723054591" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white px-2.5 py-1 rounded-full text-[10px] font-mono font-bold transition-all shadow-md hover:-translate-y-1 hover:scale-105"
                >
                  <span className="text-xs">💬</span>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* ==========================================
              SECTION 2: SKILLS TAPE BAR
              ========================================== */}
          <div className="bg-white rounded-xl py-3 px-4 shadow-lg border border-gray-100 flex flex-wrap gap-2.5 relative items-center justify-start mt-1 mb-6 animate-fade-up" style={{ animationDelay: '0.3s' } as React.CSSProperties}>
            
            {/* Pinned yellow tape effect */}
            <div className="absolute -top-3.5 left-4 bg-yellow-100/90 hover:bg-yellow-100 border border-yellow-200/60 px-4 py-0.5 shadow-sm transform -rotate-2 flex items-center justify-center pointer-events-none select-none">
              <span className="font-cursive text-gray-700 font-bold text-sm tracking-wider">Skills & Spec</span>
              {/* Little tape notch lines */}
              <div className="absolute top-0 bottom-0 left-0.5 w-[2px] bg-yellow-200/40"></div>
              <div className="absolute top-0 bottom-0 right-0.5 w-[2px] bg-yellow-200/40"></div>
            </div>

            <div className="w-full h-2"></div> {/* Spacer for tape sticker overlay */}

            {/* Scaleable Colorful interactive tags */}
            {skillTags.map((tag, i) => {
              const currentRot = skillRotations[i] || 0;
              return (
                <div
                  key={tag.text}
                  onMouseEnter={() => handleSkillMouseEnter(i)}
                  onMouseLeave={() => handleSkillMouseLeave(i)}
                  className={`px-3 py-1 rounded-md text-[10px] font-mono font-bold tracking-tight cursor-default transition-all duration-300 shadow-sm uppercase ${tag.bg}`}
                  style={{
                    transform: `rotate(${currentRot}deg) scale(${currentRot !== 0 ? 1.1 : 1})`,
                  }}
                >
                  <span>⚡ {tag.text}</span>
                </div>
              );
            })}
          </div>

          {/* ==========================================
              SECTION 3: BOTTOM (CLIPBOARD CARD)
              ========================================== */}
          <div 
            className="bg-[#faf6ee] rounded-2xl p-4 sm:p-6 shadow-xl border border-amber-100 relative pt-10 mt-1 animate-fade-up"
            style={{ animationDelay: '0.45s' } as React.CSSProperties}
          >
            {/* Metallic Clipboard Clip centered atop card */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-9 bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400 border-2 border-gray-400 rounded-t-lg shadow-md flex items-center justify-center p-1 cursor-zoom-in group">
              <div className="w-10 h-1.5 bg-gray-500 rounded-full shadow-inner"></div>
              {/* Central clip nut rivet */}
              <div className="w-4 h-4 rounded-full bg-slate-600/90 border border-slate-500 absolute -bottom-1 shadow-sm flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6">
              
              {/* LEFT COLUMN: Projects Grid */}
              <div className="flex flex-col">
                <div className="mb-4 flex items-baseline gap-1.5">
                  <h3 className="font-cursive text-2xl font-bold text-amber-900 border-b-2 border-dashed border-amber-300 pb-0.5 leading-none">
                    My Projects
                  </h3>
                  <span className="font-cursive text-sm text-blue-500 italic font-semibold">Recently</span>
                </div>

                {/* 5 Project cards (2 columns, first spans 2 cols) */}
                <div className="grid grid-cols-2 gap-3.5">
                  {projects.map((proj, idx) => {
                    const isFull = proj.id === 1;
                    return (
                      <div
                        key={proj.id}
                        onMouseMove={(e) => handleMouseMove(e, proj.id)}
                        onMouseLeave={() => handleMouseLeave(proj.id)}
                        className={`group relative rounded-xl p-3 bg-gradient-to-br ${proj.gradient} border-[1.5px] border-yellow-300 shadow-md flex flex-col justify-between overflow-hidden cursor-crosshair min-h-[120px] transition-all duration-200 select-none ${
                          isFull ? 'col-span-2 p-4 min-h-[140px]' : 'col-span-1'
                        }`}
                        style={{
                          transform: tiltStyles[proj.id] || 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)',
                          boxShadow: tiltStyles[proj.id] ? '0 15px 25px rgba(0,0,0,0.35)' : '0 4px 6px rgba(0,0,0,0.15)'
                        }}
                      >
                        {/* Shimmer overlay effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                        {/* Top detail */}
                        <div className="flex items-center justify-between pointer-events-none mb-1">
                          <span className="text-[9px] font-mono uppercase bg-black/45 text-yellow-300 font-bold px-1.5 py-0.5 rounded border border-yellow-300/30">
                            {proj.type}
                          </span>
                          <span className="text-[10px] font-mono text-white/70 font-semibold shadow-sm">
                            {proj.year}
                          </span>
                        </div>

                        {/* Mid detail */}
                        <div className="my-2 flex flex-col pointer-events-none">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl filter drop-shadow-md shrink-0 block group-hover:scale-125 transition-transform">
                              {proj.emoji}
                            </span>
                            <span className="text-[11px] sm:text-[12px] font-sans font-bold leading-tight text-white drop-shadow-[1px_1px_0px_rgba(0,0,0,0.85)] uppercase">
                              {proj.title}
                            </span>
                          </div>
                          
                          {/* Description displays inside detailed elements or on full card */}
                          {isFull && (
                            <p className="text-[9.5px] font-sans text-stone-200 leading-normal mt-1.5 drop-shadow-[1px_1px_1px_rgba(0,0,0,0.5)]">
                              {proj.description}
                            </p>
                          )}
                        </div>

                        {/* Bottom sticker banner */}
                        <div className="mt-2 bg-black/40 backdrop-blur-xs border-t border-white/10 -mx-3 -mb-3 px-3 py-1 flex items-center justify-between pointer-events-none">
                          <span className="text-[8px] font-mono text-stone-200 font-bold uppercase tracking-wider">
                            {proj.label}
                          </span>
                          <span className="text-[8px] font-mono text-cyan-300 uppercase tracking-widest font-bold flex items-center gap-1">
                            <Play className="w-2 h-2 fill-current" /> Play Live
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT COLUMN: Experience, Timeline, and Tools */}
              <div className="flex flex-col justify-between">
                <div>
                  <h3 className="font-cursive text-2xl font-bold text-amber-900 border-b-2 border-dashed border-amber-300 pb-0.5 leading-none mb-4 inline-block">
                    Experience
                  </h3>

                  {/* 3 Colored Sticky receipt notes */}
                  <div className="flex flex-col gap-3.5">
                    
                    {/* Entry 1: Green Receipt */}
                    <div className="bg-emerald-50 hover:bg-emerald-100/90 border border-emerald-200 p-3 rounded-xl shadow-sm transition-all hover:scale-[1.02] -rotate-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">
                          Freelance Edit
                        </span>
                        <span className="text-[8px] font-mono text-emerald-600 font-bold">2025 - Present</span>
                      </div>
                      <h4 className="text-[12px] font-sans font-bold text-emerald-950 uppercase leading-tight select-text">
                        Freelance Video Editor
                      </h4>
                      <p className="text-[10px] font-sans text-emerald-850 mt-1 select-text">
                        Leading edits for international and local creators. Handled high retention cuts, color corrections and flow pacing to push CTR +30%.
                      </p>
                    </div>

                    {/* Entry 2: Blue Lined ticket */}
                    <div className="bg-indigo-50/90 hover:bg-indigo-100/90 border border-indigo-200 p-3 rounded-xl shadow-sm transition-all hover:scale-[1.02] rotate-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 bg-indigo-100 text-indigo-800 font-bold rounded">
                          YOUTUBE CREATOR
                        </span>
                        <span className="text-[8px] font-mono text-indigo-600 font-bold">2025 - ONGOING</span>
                      </div>
                      <h4 className="text-[12px] font-sans font-bold text-indigo-950 uppercase leading-tight select-text">
                        Content Creator
                      </h4>
                      <p className="text-[10px] font-sans text-indigo-850 mt-1 select-text">
                        Managing fully automated & high concept tech edits, tutorials, and assets distributions on YouTube channel with continuous audience growth.
                      </p>
                    </div>

                    {/* Entry 3: Orange sticker */}
                    <div className="bg-amber-50 hover:bg-amber-100/90 border border-amber-200 p-3 rounded-xl shadow-sm transition-all hover:scale-[1.02] -rotate-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 bg-amber-100 text-amber-800 font-bold rounded">
                          INTERNSHIP
                        </span>
                        <span className="text-[8px] font-mono text-amber-600 font-bold">2026 - 2027</span>
                      </div>
                      <h4 className="text-[12px] font-sans font-bold text-amber-950 uppercase leading-tight select-text">
                        Motion Designer – Internship
                      </h4>
                      <p className="text-[10px] font-sans text-amber-850 mt-1 select-text">
                        Assisting agency leads in keyframe asset animation, neon trails, dynamic titles overlays and rendering high-quality commercial assets.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Section: Tools I Use */}
                <div className="mt-6 pt-5 border-t border-amber-250/20">
                  <p className="font-mono text-[10px] uppercase font-bold tracking-widest text-[#00acc1] mb-2">
                    🛠️ Tools I Use
                  </p>
                  
                  {/* 6 Grid Icons (44px squares, correct colors, hover lifts and scales) */}
                  <div className="flex gap-2 flex-wrap">
                    {['Pr', 'Ae', 'Ps', 'capcut', 'Ai', 'Au'].map((tool) => {
                      const style = getAdobeStyle(tool);
                      return (
                        <div
                          key={tool}
                          className={`w-11 h-11 rounded-lg border border-opacity-70 flex items-center justify-center cursor-help transition-all duration-300 hover:-translate-y-1.5 hover:scale-115 ${style.bg} ${style.border} ${style.shadow}`}
                          title={style.fullName}
                        >
                          <span className={`font-mono text-xs font-bold leading-none ${style.text}`}>
                            {tool === 'capcut' ? 'Cc' : tool}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* ==========================================
              INTERACTIVE OPTIONAL TRIPLE INTEGRATION:
              PINNED MESSAGE BOARD / SCRAPBOOK GREETINGS
              ========================================== */}
          <div className="mt-6 bg-[#faf6ee]/70 border border-dashed border-amber-900/30 rounded-2xl p-4 shadow-inner">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2 border-b border-amber-900/10 pb-2">
              <div>
                <h3 className="font-cursive text-xl font-bold text-amber-900 leading-none">
                  📌 Scrapbook Sticky Board
                </h3>
                <p className="text-[9.5px] text-amber-800 font-medium font-sans mt-1">
                  Leave a permanent note, review, or quick message pinned directly onto my corkboard!
                </p>
              </div>
              <span className="text-[9px] font-mono uppercase bg-amber-200/60 font-bold px-2 py-0.5 rounded text-amber-900 border border-amber-900/10 select-none">
                {stickyNotes.length} pinned
              </span>
            </div>

            {/* Sticky Notes Render (Fluid Flex layout, absolute rotations) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              {stickyNotes.map((note) => (
                <div
                  key={note.id}
                  className="p-3 shadow-md border relative transition-all duration-300 hover:scale-[1.03] select-text flex flex-col justify-between"
                  style={{
                    backgroundColor: note.color,
                    borderColor: 'rgba(0, 0, 0, 0.08)',
                    transform: `rotate(${note.rotate}deg)`,
                    boxShadow: '0 4px 10px rgba(0,0,0,0.06), inset 0 -4px 6px rgba(0,0,0,0.02)'
                  }}
                >
                  {/* Push Pin atop sticky note */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-cyan-600 border border-cyan-800 shadow-sm flex items-center justify-center pointer-events-none">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 absolute top-0.5 left-0.5"></div>
                  </div>

                  <button
                    onClick={() => handleDeleteNote(note.id)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full hover:bg-black/10 flex items-center justify-center text-gray-600 transition-colors pointer-events-auto"
                    title="Remove Pin"
                  >
                    <Trash2 className="w-3 h-3 text-red-600" />
                  </button>

                  <p className="text-[10px] font-sans leading-relaxed text-gray-800 italic pr-3 font-semibold mb-2">
                    "{note.text}"
                  </p>
                  
                  <p className="text-[9px] font-mono text-right text-gray-600 font-bold uppercase tracking-wider mt-1 border-t border-black/5 pt-1">
                    - {note.author}
                  </p>
                </div>
              ))}
            </div>

            {/* Note post form */}
            <form onSubmit={addStickyNote} className="bg-amber-100/50 p-2.5 rounded-lg border border-amber-900/10 flex flex-col sm:flex-row gap-2.5 items-end">
              <div className="flex-1 w-full gap-2 grid grid-cols-1 sm:grid-cols-[1.5fr_1fr]">
                <input
                  type="text"
                  placeholder="Type message: e.g. 'Epic color grading skills!'"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  maxLength={120}
                  className="px-2.5 py-1.5 bg-white text-xs border border-amber-900/15 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                />
                
                <input
                  type="text"
                  placeholder="Your Name / Client"
                  value={noteAuthor}
                  onChange={(e) => setNoteAuthor(e.target.value)}
                  maxLength={20}
                  className="px-2.5 py-1.5 bg-white text-xs border border-amber-900/15 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                />
              </div>

              {/* Color selectors and Send */}
              <div className="flex items-center gap-2 shrink-0 justify-between w-full sm:w-auto">
                <div className="flex gap-1.5">
                  {['#fff9c4', '#e2f0cb', '#ffb3ba', '#ffd1b3'].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNoteColor(color)}
                      className={`w-5 h-5 rounded-full border shadow-inner transition-transform ${
                        noteColor === color ? 'scale-120 ring-1 ring-blue-500 border-transparent' : 'border-black/10'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#5c3e21] hover:bg-[#4a3119] text-white text-[10px] font-mono font-bold uppercase tracking-wider rounded-md flex items-center gap-1 shadow transition-all hover:scale-103"
                >
                  <Send className="w-3 h-3" /> Pin Note
                </button>
              </div>
            </form>
          </div>

          {/* Board Footer */}
          <div className="mt-5 text-center pointer-events-none">
            <span className="font-cursive text-sm text-[#5c3e21]/70 font-bold">
              📷 Devendra Kumar Digital Scrapbook • Raipur Chhattisgarh
            </span>
          </div>

        </div>

        {/* Small external portfolio shadow card sticker */}
        <div className="absolute -bottom-10 left-4 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 text-emerald-800 text-[9px] font-mono font-bold px-3 py-1 rounded shadow-md transform rotate-2 pointer-events-auto cursor-help">
          ✓ Clean Code & Verified Build Setup
        </div>
      </div>

    </div>
  );
}
