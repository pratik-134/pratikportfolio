'use client';

import React from 'react';
import styles from './ProjectDiagrams.module.scss';

interface DiagramProps {
  type: 'marketplace' | 'booking' | 'security';
}

export default function ProjectDiagram({ type }: DiagramProps) {
  if (type === 'marketplace') {
    return (
      <div className={styles.diagramContainer} aria-hidden="true">
        <div className={styles.diagramHeader}>
          <span className={styles.codeTag}>FIG 01.1 // DYNAMIC CMS & ISR ARCHITECTURE</span>
          <span className={styles.statusLive}>LATENCY: -1,220ms</span>
        </div>
        <svg
          viewBox="0 0 540 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.svgGraphic}
        >
          {/* Blueprint Grid */}
          <defs>
            <pattern id="grid-pattern-1" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(17, 17, 17, 0.08)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern-1)" />

          {/* Coordinate Crosshairs */}
          <line x1="20" y1="20" x2="35" y2="20" stroke="#E4411F" strokeWidth="1.5" />
          <line x1="20" y1="20" x2="20" y2="35" stroke="#E4411F" strokeWidth="1.5" />
          <line x1="520" y1="20" x2="505" y2="20" stroke="#E4411F" strokeWidth="1.5" />
          <line x1="520" y1="20" x2="520" y2="35" stroke="#E4411F" strokeWidth="1.5" />

          {/* Core Pipeline Nodes */}
          {/* Node 1: Dynamic Catch-all Router */}
          <rect x="40" y="50" width="130" height="65" rx="2" fill="#EFEBE3" stroke="#111111" strokeWidth="1.5" />
          <text x="52" y="74" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold">01 / ROUTE RESOLVER</text>
          <text x="52" y="94" fill="#7E7A73" fontSize="9" fontFamily="monospace">[[...slug]] catch-all</text>
          <circle cx="155" cy="82" r="3" fill="#E4411F" />

          {/* Arrow 1 */}
          <path d="M 170 82 L 205 82" stroke="#111111" strokeWidth="1.2" strokeDasharray="3 3" />
          <polygon points="205,82 198,78 198,86" fill="#111111" />

          {/* Node 2: DynamicRenderer Engine */}
          <rect x="205" y="40" width="160" height="85" rx="2" fill="#FFFFFF" stroke="#E4411F" strokeWidth="1.5" />
          <text x="218" y="64" fill="#E4411F" fontSize="11" fontFamily="monospace" fontWeight="bold">DynamicRenderer()</text>
          <text x="218" y="82" fill="#111111" fontSize="9" fontFamily="monospace">60+ Sections via next/dynamic</text>
          <text x="218" y="102" fill="#7E7A73" fontSize="8" fontFamily="monospace">Payload minimized</text>

          {/* Arrow 2 */}
          <path d="M 365 82 L 400 82" stroke="#111111" strokeWidth="1.2" />
          <polygon points="400,82 393,78 393,86" fill="#111111" />

          {/* Node 3: Tag-based ISR Cache */}
          <rect x="400" y="50" width="105" height="65" rx="2" fill="#EFEBE3" stroke="#111111" strokeWidth="1.5" />
          <text x="410" y="74" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold">TAG-BASED ISR</text>
          <text x="410" y="94" fill="#E4411F" fontSize="9" fontFamily="monospace">Zero CLS Shift</text>

          {/* Lower Faceted Search Engine Layout */}
          <rect x="40" y="160" width="465" height="130" rx="2" fill="rgba(255, 255, 255, 0.7)" stroke="#111111" strokeWidth="1.2" />
          <line x1="40" y1="190" x2="505" y2="190" stroke="#111111" strokeWidth="1" />
          <text x="55" y="180" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold">CATALOG SEARCH & IN-BROWSER QUOTING ENGINE</text>
          <text x="410" y="180" fill="#E4411F" fontSize="9" fontFamily="monospace">URL_SYNC: ACTIVE</text>

          {/* Search Filters Row */}
          <rect x="55" y="205" width="85" height="24" rx="2" fill="#EFEBE3" stroke="rgba(17,17,17,0.3)" />
          <text x="63" y="221" fill="#111111" fontSize="8" fontFamily="monospace">CATEGORY [CNC]</text>

          <rect x="150" y="205" width="85" height="24" rx="2" fill="#EFEBE3" stroke="rgba(17,17,17,0.3)" />
          <text x="158" y="221" fill="#111111" fontSize="8" fontFamily="monospace">YEAR: 2018-2024</text>

          <rect x="245" y="205" width="105" height="24" rx="2" fill="#EFEBE3" stroke="rgba(17,17,17,0.3)" />
          <text x="253" y="221" fill="#111111" fontSize="8" fontFamily="monospace">AUTOCOMPLETE [DEBOUNCED]</text>

          <rect x="360" y="205" width="130" height="24" rx="2" fill="#111111" />
          <text x="372" y="221" fill="#FFFFFF" fontSize="8" fontFamily="monospace">PDF QUOTE GENERATOR</text>

          {/* Machine Inventory Data Wave */}
          <path d="M 55 265 C 120 240, 200 280, 280 255 C 360 230, 430 270, 490 245" stroke="#E4411F" strokeWidth="1.5" strokeDasharray="4 2" />
          <circle cx="280" cy="255" r="4" fill="#E4411F" />
          <text x="290" y="258" fill="#111111" fontSize="8" fontFamily="monospace">SWIPER / LIGHTGALLERY SYNC</text>
        </svg>
      </div>
    );
  }

  if (type === 'booking') {
    return (
      <div className={styles.diagramContainer} aria-hidden="true">
        <div className={styles.diagramHeader}>
          <span className={styles.codeTag}>FIG 02.1 // REDUX-SAGA ASYNC SCHEDULING MATRIX</span>
          <span className={styles.statusLive}>STATE: RECONCILED</span>
        </div>
        <svg
          viewBox="0 0 540 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.svgGraphic}
        >
          <defs>
            <pattern id="grid-pattern-2" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(17, 17, 17, 0.08)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern-2)" />

          {/* Redux-Saga Dispatch Pipeline */}
          <rect x="40" y="40" width="140" height="60" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
          <text x="52" y="62" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold">REDUX DISPATCH</text>
          <text x="52" y="80" fill="#7E7A73" fontSize="8" fontFamily="monospace">BOOKING_QUERY_INIT</text>

          <path d="M 180 70 L 220 70" stroke="#111111" strokeWidth="1.5" />
          <polygon points="220,70 213,66 213,74" fill="#111111" />

          {/* Saga Orchestrator */}
          <rect x="220" y="35" width="160" height="70" rx="2" fill="#EFEBE3" stroke="#E4411F" strokeWidth="1.5" />
          <text x="232" y="58" fill="#E4411F" fontSize="11" fontFamily="monospace" fontWeight="bold">REDUX-SAGA WORKER</text>
          <text x="232" y="74" fill="#111111" fontSize="9" fontFamily="monospace">takeLatest(FETCH_SLOTS)</text>
          <text x="232" y="90" fill="#7E7A73" fontSize="8" fontFamily="monospace">Cart & Concurrency Lock</text>

          <path d="M 380 70 L 420 70" stroke="#111111" strokeWidth="1.5" />
          <polygon points="420,70 413,66 413,74" fill="#111111" />

          {/* Stripe & Auth Checkout */}
          <rect x="420" y="40" width="85" height="60" rx="2" fill="#111111" />
          <text x="430" y="64" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="bold">STRIPE</text>
          <text x="430" y="82" fill="#E4411F" fontSize="8" fontFamily="monospace">CHECKOUT</text>

          {/* Interactive Weekly Calendar Slots Matrix */}
          <g transform="translate(40, 130)">
            <rect width="465" height="160" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
            <text x="15" y="24" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold">ANT DESIGN CUSTOM CALENDAR ENGINE // 7-DAY REALTIME MATRIX</text>

            {/* Days columns */}
            {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day, idx) => (
              <g key={day} transform={`translate(${15 + idx * 64}, 40)`}>
                <text x="28" y="12" textAnchor="middle" fill="#7E7A73" fontSize="8" fontFamily="monospace">{day}</text>
                <rect x="4" y="20" width="50" height="22" rx="1" fill={idx === 2 || idx === 4 ? '#E4411F' : '#EFEBE3'} stroke="rgba(17,17,17,0.15)" />
                <text x="29" y="34" textAnchor="middle" fill={idx === 2 || idx === 4 ? '#FFFFFF' : '#111111'} fontSize="8" fontFamily="monospace">
                  {idx === 2 ? 'LOCKED' : idx === 4 ? 'BOOKED' : '09:00'}
                </text>
                <rect x="4" y="50" width="50" height="22" rx="1" fill={idx === 0 ? '#111111' : '#EFEBE3'} stroke="rgba(17,17,17,0.15)" />
                <text x="29" y="64" textAnchor="middle" fill={idx === 0 ? '#FFFFFF' : '#111111'} fontSize="8" fontFamily="monospace">
                  {idx === 0 ? 'ACTIVE' : '11:30'}
                </text>
                <rect x="4" y="80" width="50" height="22" rx="1" fill="#EFEBE3" stroke="rgba(17,17,17,0.15)" />
                <text x="29" y="94" textAnchor="middle" fill="#111111" fontSize="8" fontFamily="monospace">14:00</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    );
  }

  // Security Platform
  return (
    <div className={styles.diagramContainer} aria-hidden="true">
      <div className={styles.diagramHeader}>
        <span className={styles.codeTag}>FIG 03.1 // AUDIT PIPELINE & VECTOR PDF COMPILER</span>
        <span className={styles.statusLive}>ENCRYPTION: SHA-256</span>
      </div>
      <svg
        viewBox="0 0 540 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.svgGraphic}
      >
        <defs>
          <pattern id="grid-pattern-3" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(17, 17, 17, 0.08)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern-3)" />

        {/* Step-by-Step Questionnaire Branching */}
        <g transform="translate(40, 40)">
          <rect width="465" height="120" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
          <text x="16" y="24" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold">MULTI-STEP QUESTIONNAIRE // CONDITIONAL BRANCH ENGINE</text>

          {/* Stepper nodes */}
          <circle cx="50" cy="65" r="14" fill="#111111" />
          <text x="50" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">01</text>
          <text x="50" y="95" textAnchor="middle" fill="#111111" fontSize="8" fontFamily="monospace">AUTH</text>

          <line x1="64" y1="65" x2="135" y2="65" stroke="#111111" strokeWidth="1.5" />

          <circle cx="150" cy="65" r="14" fill="#111111" />
          <text x="150" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">02</text>
          <text x="150" y="95" textAnchor="middle" fill="#111111" fontSize="8" fontFamily="monospace">INFRA</text>

          <line x1="164" y1="65" x2="235" y2="65" stroke="#111111" strokeWidth="1.5" />

          <circle cx="250" cy="65" r="14" fill="#E4411F" />
          <text x="250" y="69" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">03</text>
          <text x="250" y="95" textAnchor="middle" fill="#E4411F" fontSize="8" fontFamily="monospace">AI/ML AUDIT</text>

          {/* Branching forks */}
          <path d="M 264 65 L 330 45" stroke="#E4411F" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="340" cy="45" r="10" fill="#EFEBE3" stroke="#E4411F" strokeWidth="1.5" />
          <text x="340" y="48" textAnchor="middle" fill="#E4411F" fontSize="7" fontFamily="monospace">Tier A</text>

          <path d="M 264 65 L 330 85" stroke="#111111" strokeWidth="1.5" />
          <circle cx="340" cy="85" r="10" fill="#111111" />
          <text x="340" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontFamily="monospace">Tier B</text>

          <line x1="355" y1="65" x2="415" y2="65" stroke="#111111" strokeWidth="1.5" />
          <rect x="415" y="45" width="40" height="40" rx="2" fill="#EFEBE3" stroke="#111111" strokeWidth="1.2" />
          <text x="435" y="68" textAnchor="middle" fill="#111111" fontSize="8" fontFamily="monospace">JSON</text>
        </g>

        {/* Lower PDF Compiler & Webhook pipeline */}
        <g transform="translate(40, 180)">
          <rect width="220" height="110" rx="2" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
          <text x="15" y="24" fill="#111111" fontSize="10" fontFamily="monospace" fontWeight="bold">STRIPE WEBHOOK GATE</text>
          <text x="15" y="48" fill="#7E7A73" fontSize="8" fontFamily="monospace">checkout.session.completed</text>
          <rect x="15" y="60" width="190" height="30" rx="2" fill="rgba(228,65,31,0.08)" stroke="#E4411F" />
          <text x="25" y="78" fill="#E4411F" fontSize="8" fontFamily="monospace">VERIFIED: ACCESS GRANTED</text>

          <rect x="245" y="0" width="260" height="110" rx="2" fill="#111111" />
          <text x="260" y="24" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">AUTOMATED PDF PIPELINE</text>
          <text x="260" y="46" fill="#A09D96" fontSize="8" fontFamily="monospace">Dynamic rendering to technical audit doc</text>
          <line x1="260" y1="60" x2="485" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="260" y="80" fill="#E4411F" fontSize="8" fontFamily="monospace">EXECUTIVE SUMMARY + RISK METRICS</text>
          <text x="260" y="96" fill="#FFFFFF" fontSize="8" fontFamily="monospace">ON-DEMAND BROWSER DOWNLOAD</text>
        </g>
      </svg>
    </div>
  );
}
