interface ProjectArtworkProps {
  projectId: string;
}

export function ProjectArtwork({projectId}: ProjectArtworkProps) {
  if (projectId === 'h-wellbeing') {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full select-none"
        role="img"
        aria-label="H Wellbeing AI Healthcare Assistant architecture illustration"
      >
        <defs>
          <linearGradient id="hwBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#090F24" />
            <stop offset="100%" stopColor="#161133" />
          </linearGradient>
          <linearGradient id="hwWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <rect width="480" height="260" fill="url(#hwBg)" />
        {/* Subtle grid */}
        <g stroke="rgba(148, 163, 184, 0.07)" strokeWidth="1">
          <line x1="0" y1="65" x2="480" y2="65" />
          <line x1="0" y1="130" x2="480" y2="130" />
          <line x1="0" y1="195" x2="480" y2="195" />
          <line x1="120" y1="0" x2="120" y2="260" />
          <line x1="240" y1="0" x2="240" y2="260" />
          <line x1="360" y1="0" x2="360" y2="260" />
        </g>

        {/* Clinical biometric waveform */}
        <path
          d="M 24 146 L 96 146 L 118 118 L 136 172 L 158 84 L 182 184 L 204 128 L 224 146 L 310 146"
          fill="none"
          stroke="url(#hwWave)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* CNN Dermatological grid scanner */}
        <g transform="translate(316, 48)">
          <rect
            x="0"
            y="0"
            width="128"
            height="128"
            rx="14"
            fill="rgba(15, 23, 42, 0.8)"
            stroke="rgba(139, 92, 246, 0.45)"
            strokeWidth="1.2"
          />
          <circle
            cx="64"
            cy="64"
            r="36"
            fill="rgba(139, 92, 246, 0.14)"
            stroke="#8B5CF6"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle cx="64" cy="64" r="14" fill="rgba(167, 139, 250, 0.35)" />
          <path
            d="M 22 36 L 22 22 L 36 22 M 92 22 L 106 22 L 106 36 M 22 92 L 22 106 L 36 106 M 92 106 L 106 106 L 106 92"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        {/* Bottom semantic labels */}
        <g className="font-mono" fontSize="10.5" fill="#94A3B8">
          <text x="32" y="222">NLP Triage</text>
          <text x="148" y="222">FastAPI Inference</text>
          <text x="316" y="222">CNN Vision · HANA</text>
        </g>
      </svg>
    );
  }

  if (projectId === 'medical-chatbot') {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full select-none"
        role="img"
        aria-label="Medical Chatbot Retrieval-Augmented Generation architecture illustration"
      >
        <defs>
          <linearGradient id="mcBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#070E24" />
            <stop offset="100%" stopColor="#140F2D" />
          </linearGradient>
        </defs>
        <rect width="480" height="260" fill="url(#mcBg)" />

        {/* Vector cluster nodes (Pinecone) */}
        <g>
          {[
            [72, 68],
            [118, 96],
            [68, 134],
            [126, 162],
            [86, 192],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line
                x1={cx}
                y1={cy}
                x2="232"
                y2="130"
                stroke="rgba(139, 92, 246, 0.3)"
                strokeWidth="1.2"
                strokeDasharray="3 4"
              />
              <circle
                cx={cx}
                cy={cy}
                r="7"
                fill="rgba(30, 58, 138, 0.7)"
                stroke="#818CF8"
                strokeWidth="1.4"
              />
            </g>
          ))}
        </g>

        {/* Central LangChain Retriever Hub */}
        <g transform="translate(232, 130)">
          <circle
            cx="0"
            cy="0"
            r="38"
            fill="rgba(15, 23, 42, 0.9)"
            stroke="#8B5CF6"
            strokeWidth="1.6"
          />
          <circle
            cx="0"
            cy="0"
            r="24"
            fill="rgba(139, 92, 246, 0.18)"
            stroke="rgba(167, 139, 250, 0.5)"
            strokeWidth="1"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize="11"
            fontWeight="600"
            className="font-mono"
          >
            RAG
          </text>
        </g>

        {/* Grounded LLM Chat Response */}
        <line
          x1="270"
          y1="130"
          x2="316"
          y2="130"
          stroke="#A78BFA"
          strokeWidth="1.8"
        />
        <g transform="translate(316, 66)">
          <rect
            x="0"
            y="0"
            width="132"
            height="128"
            rx="14"
            fill="rgba(15, 23, 42, 0.88)"
            stroke="rgba(148, 163, 184, 0.25)"
            strokeWidth="1.2"
          />
          <rect x="16" y="22" width="76" height="8" rx="4" fill="#8B5CF6" opacity="0.7" />
          <rect x="16" y="42" width="98" height="7" rx="3.5" fill="#475569" />
          <rect x="16" y="58" width="88" height="7" rx="3.5" fill="#475569" />
          <rect x="16" y="84" width="96" height="24" rx="8" fill="rgba(139, 92, 246, 0.15)" stroke="rgba(139, 92, 246, 0.35)" />
          <rect x="26" y="93" width="66" height="6" rx="3" fill="#C4B5FD" />
        </g>

        <g className="font-mono" fontSize="10.5" fill="#94A3B8">
          <text x="52" y="228">Pinecone Vectors</text>
          <text x="196" y="228">LangChain</text>
          <text x="334" y="228">Grounded LLM</text>
        </g>
      </svg>
    );
  }

  if (projectId === 'handwritten-text-recognition') {
    return (
      <svg
        viewBox="0 0 480 260"
        className="h-full w-full select-none"
        role="img"
        aria-label="Handwritten Text Recognition CNN OCR pipeline illustration"
      >
        <defs>
          <linearGradient id="ocrBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#080D1F" />
            <stop offset="100%" stopColor="#131031" />
          </linearGradient>
        </defs>
        <rect width="480" height="260" fill="url(#ocrBg)" />

        {/* Scanned manuscript panel */}
        <g transform="translate(32, 46)">
          <rect
            x="0"
            y="0"
            width="148"
            height="136"
            rx="12"
            fill="rgba(15, 23, 42, 0.86)"
            stroke="rgba(148, 163, 184, 0.25)"
          />
          {/* Stylized cursive stroke path */}
          <path
            d="M 22 48 C 34 24, 48 64, 62 42 C 74 26, 86 58, 102 40 C 114 28, 122 48, 128 42"
            fill="none"
            stroke="#C4B5FD"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 22 90 C 38 72, 52 102, 70 84 C 84 72, 98 96, 118 82"
            fill="none"
            stroke="#818CF8"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Bounding box highlight */}
          <rect
            x="16"
            y="24"
            width="116"
            height="34"
            rx="4"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        </g>

        {/* CNN Feature Maps */}
        <g transform="translate(214, 54)">
          <rect x="0" y="0" width="52" height="120" rx="8" fill="rgba(99, 102, 241, 0.14)" stroke="rgba(99, 102, 241, 0.45)" />
          <rect x="16" y="12" width="46" height="96" rx="8" fill="rgba(139, 92, 246, 0.2)" stroke="rgba(139, 92, 246, 0.55)" />
          <rect x="32" y="24" width="40" height="72" rx="8" fill="rgba(167, 139, 250, 0.28)" stroke="#A78BFA" />
        </g>

        {/* Decoded text output */}
        <g transform="translate(324, 58)">
          <rect
            x="0"
            y="0"
            width="124"
            height="112"
            rx="12"
            fill="rgba(15, 23, 42, 0.88)"
            stroke="rgba(139, 92, 246, 0.35)"
          />
          <text x="18" y="38" fill="#E2E8F0" fontSize="13" className="font-mono">
            Hello AI
          </text>
          <text x="18" y="64" fill="#A78BFA" fontSize="13" className="font-mono">
            Scan OCR
          </text>
          <rect x="18" y="80" width="84" height="6" rx="3" fill="#334155" />
        </g>

        <line x1="180" y1="114" x2="212" y2="114" stroke="#6366F1" strokeWidth="1.5" />
        <line x1="286" y1="114" x2="322" y2="114" stroke="#A78BFA" strokeWidth="1.5" />

        <g className="font-mono" fontSize="10.5" fill="#94A3B8">
          <text x="44" y="222">Scanned Input</text>
          <text x="216" y="222">CNN Layers</text>
          <text x="334" y="222">Digital Text</text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 260"
      className="h-full w-full select-none"
      role="img"
      aria-label="Night Patrol Robot autonomous surveillance radar and hardware illustration"
    >
      <defs>
        <linearGradient id="nprBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#060B1D" />
          <stop offset="100%" stopColor="#0F1530" />
        </linearGradient>
        <radialGradient id="radarSweep" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.02" />
        </radialGradient>
      </defs>
      <rect width="480" height="260" fill="url(#nprBg)" />

      {/* Concentric IR surveillance radar */}
      <g transform="translate(155, 122)">
        <circle cx="0" cy="0" r="84" fill="url(#radarSweep)" stroke="rgba(139, 92, 246, 0.35)" />
        <circle cx="0" cy="0" r="56" fill="none" stroke="rgba(99, 102, 241, 0.3)" strokeDasharray="4 4" />
        <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(167, 139, 250, 0.45)" />
        <path d="M 0 0 L 58 -58 A 84 84 0 0 1 82 14 Z" fill="rgba(139, 92, 246, 0.22)" />
        <circle cx="42" cy="-26" r="4" fill="#A78BFA" />
        <circle cx="0" cy="0" r="5" fill="#E2E8F0" />
      </g>

      {/* Rover schematic card */}
      <g transform="translate(278, 56)">
        <rect
          x="0"
          y="0"
          width="164"
          height="132"
          rx="14"
          fill="rgba(15, 23, 42, 0.85)"
          stroke="rgba(148, 163, 184, 0.22)"
        />
        {/* Chassis & wheels */}
        <rect x="38" y="40" width="88" height="46" rx="8" fill="#1E293B" stroke="#8B5CF6" strokeWidth="1.4" />
        <rect x="32" y="30" width="22" height="10" rx="3" fill="#6366F1" />
        <rect x="110" y="30" width="22" height="10" rx="3" fill="#6366F1" />
        <rect x="32" y="86" width="22" height="10" rx="3" fill="#6366F1" />
        <rect x="110" y="86" width="22" height="10" rx="3" fill="#6366F1" />
        {/* Night vision lens */}
        <circle cx="82" cy="63" r="11" fill="#0F172A" stroke="#A78BFA" strokeWidth="1.6" />
        <circle cx="82" cy="63" r="4" fill="#38BDF8" />
        <text x="82" y="116" textAnchor="middle" fill="#94A3B8" fontSize="10" className="font-mono">
          Arduino · HC-05
        </text>
      </g>

      <g className="font-mono" fontSize="10.5" fill="#94A3B8">
        <text x="72" y="232">IR Sensor Sweep</text>
        <text x="292" y="232">Autonomous Chassis</text>
      </g>
    </svg>
  );
}
