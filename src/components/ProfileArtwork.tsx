import {motion} from 'framer-motion';
import {Camera, RotateCcw} from 'lucide-react';
import {useEffect, useRef, useState, type ChangeEvent} from 'react';
import {PERSONAL_INFO} from '../data/portfolioData';

const NEURAL_NODES = [
  {cx: 200, cy: 52, r: 5, label: 'LLMs'},
  {cx: 328, cy: 126, r: 5, label: 'RAG'},
  {cx: 328, cy: 274, r: 5, label: 'CNN'},
  {cx: 200, cy: 348, r: 5, label: 'MLOps'},
  {cx: 72, cy: 274, r: 5, label: 'Python'},
  {cx: 72, cy: 126, r: 5, label: 'NLP'},
];

const CONNECTIONS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 0],
  [0, 3],
  [1, 4],
  [2, 5],
];

const STORAGE_KEY = 'rdk_profile_photo_preview';

export function ProfileArtwork() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [customPhoto, setCustomPhoto] = useState<string>('');
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setCustomPhoto(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const activePhoto = !imgError
    ? customPhoto || PERSONAL_INFO.profilePhoto
    : '';

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        setCustomPhoto(reader.result);
        try {
          window.localStorage.setItem(STORAGE_KEY, reader.result);
        } catch {
          // Ignore quota issues for large images
        }
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleResetPhoto = () => {
    setCustomPhoto('');
    setImgError(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="glass-surface relative flex h-full min-h-[340px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl p-6 sm:p-8">
      {/* Subtle navy-purple gradient wash inside frame */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(124, 58, 237, 0.22) 0%, rgba(30, 58, 138, 0.14) 48%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-[360px] flex-col items-center">
        <div className="relative w-full">
          <svg
            viewBox="0 0 400 400"
            className="h-auto w-full select-none"
            role="img"
            aria-label="Interactive AI and Machine Learning neural architecture illustration for Rajshekhar DK"
          >
            <defs>
              <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.15" />
              </linearGradient>
              <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E1B4B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {/* Outer slow orbital ring */}
            <motion.g
              animate={{rotate: 360}}
              transition={{duration: 48, repeat: Infinity, ease: 'linear'}}
              style={{transformOrigin: '200px 200px'}}
            >
              <circle
                cx="200"
                cy="200"
                r="168"
                fill="none"
                stroke="url(#ringGrad)"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
            </motion.g>

            {/* Counter-rotating precision ring */}
            <motion.g
              animate={{rotate: -360}}
              transition={{duration: 36, repeat: Infinity, ease: 'linear'}}
              style={{transformOrigin: '200px 200px'}}
            >
              <circle
                cx="200"
                cy="200"
                r="128"
                fill="none"
                stroke="rgba(148, 163, 184, 0.16)"
                strokeWidth="1"
                strokeDasharray="24 14 4 14"
              />
            </motion.g>

            {/* Synaptic hexagon & cross-network lines */}
            {CONNECTIONS.map(([aIdx, bIdx], idx) => {
              const a = NEURAL_NODES[aIdx];
              const b = NEURAL_NODES[bIdx];
              const isHighlighted =
                hoveredNode === a.label || hoveredNode === b.label;
              return (
                <line
                  key={idx}
                  x1={a.cx}
                  y1={a.cy}
                  x2={b.cx}
                  y2={b.cy}
                  stroke={
                    isHighlighted
                      ? 'rgba(167, 139, 250, 0.78)'
                      : 'url(#lineGrad)'
                  }
                  strokeWidth={isHighlighted ? '1.6' : '1'}
                  className="transition-all duration-200"
                />
              );
            })}

            {/* Inner core ring */}
            <circle
              cx="200"
              cy="200"
              r="78"
              fill="url(#coreGrad)"
              stroke="rgba(139, 92, 246, 0.45)"
              strokeWidth="1.5"
            />

            {/* Interactive neural domain nodes */}
            {NEURAL_NODES.map((node) => {
              const active = hoveredNode === node.label;
              const labelOffsetY =
                node.cy < 100 ? -14 : node.cy > 300 ? 22 : 4;
              const labelOffsetX =
                node.cx > 260 ? 18 : node.cx < 140 ? -18 : 0;
              const anchor =
                node.cx > 260 ? 'start' : node.cx < 140 ? 'end' : 'middle';

              return (
                <g
                  key={node.label}
                  onMouseEnter={() => setHoveredNode(node.label)}
                  onMouseLeave={() => setHoveredNode(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={active ? 16 : 11}
                    fill={
                      active
                        ? 'rgba(139, 92, 246, 0.28)'
                        : 'rgba(15, 23, 42, 0.85)'
                    }
                    stroke={active ? '#A78BFA' : 'rgba(139, 92, 246, 0.45)'}
                    strokeWidth="1.2"
                    className="transition-all duration-200"
                  />
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={node.r}
                    fill={active ? '#DDD6FE' : '#8B5CF6'}
                  />
                  <text
                    x={node.cx + labelOffsetX}
                    y={node.cy + labelOffsetY}
                    textAnchor={anchor}
                    fill={active ? '#F8FAFC' : '#94A3B8'}
                    fontSize="11.5"
                    fontWeight="500"
                    className="font-mono transition-colors duration-200"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Centered Portrait / Monogram Slot aligned inside the 78r SVG core (38% diameter) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="group pointer-events-auto relative h-[36%] w-[36%] overflow-hidden rounded-full border border-violet-400/35 bg-[#0B1120] shadow-inner">
              {activePhoto ? (
                <img
                  src={activePhoto}
                  alt="Rajshekhar DK"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1E1B4B]/80 to-[#0B1120] text-center">
                  <svg
                    viewBox="0 0 80 80"
                    className="h-12 w-12 sm:h-14 sm:w-14"
                    aria-hidden="true"
                  >
                    <circle
                      cx="40"
                      cy="28"
                      r="11"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="2"
                    />
                    <path
                      d="M19 60 C19 44, 61 44, 61 60"
                      fill="none"
                      stroke="#A78BFA"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-slate-300">
                    RDK
                  </span>
                </div>
              )}

              {/* Subtle hover overlay to upload/change photo */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label={activePhoto ? 'Change profile photo' : 'Upload profile photo'}
                className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-slate-950/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
              >
                <Camera className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span className="text-[10px] font-medium">
                  {activePhoto ? 'Change' : 'Add Photo'}
                </span>
              </button>
            </div>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Choose profile photo file"
        />

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-slate-400">
          <span>B.E. Computer Science</span>
          <span aria-hidden="true">·</span>
          <span className="text-violet-300">
            {hoveredNode ? `Focus: ${hoveredNode}` : 'Neural Profile'}
          </span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 text-slate-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white cursor-pointer"
          >
            <Camera className="h-3 w-3" aria-hidden="true" />
            <span>{activePhoto ? 'Replace Photo' : 'Add Photo'}</span>
          </button>
          {customPhoto && (
            <>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleResetPhoto}
                className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-rose-300 cursor-pointer"
                aria-label="Reset uploaded photo"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
