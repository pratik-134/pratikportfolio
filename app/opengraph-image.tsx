import { ImageResponse } from 'next/og';
import { PERSONAL_INFO } from '@/data/resume';

export const runtime = 'edge';
export const alt = `${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#EFEBE3',
          padding: '80px',
          fontFamily: 'serif',
          color: '#111111',
          border: '14px solid #111111',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'monospace',
            fontSize: 20,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#7E7A73',
            borderBottom: '1px solid rgba(17,17,17,0.2)',
            paddingBottom: '24px',
          }}
        >
          <div>01 / FOLIO EDITION 2026</div>
          <div style={{ color: '#E4411F' }}>INDORE, INDIA</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 400,
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
            }}
          >
            {PERSONAL_INFO.name}
          </div>
          <div
            style={{
              fontSize: 32,
              fontFamily: 'monospace',
              color: '#4A4742',
              letterSpacing: '0.04em',
            }}
          >
            {PERSONAL_INFO.title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(17,17,17,0.2)',
            paddingTop: '24px',
            fontFamily: 'monospace',
            fontSize: 20,
          }}
        >
          <div style={{ color: '#E4411F' }}>● {PERSONAL_INFO.status}</div>
          <div style={{ color: '#7E7A73' }}>
            Nearly 4 Years of Production Experience
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
