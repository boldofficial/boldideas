import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { PRICE_CURRENCIES } from '@/lib/currency/config';

// The default link-preview card for every page that does not set its own.
export const alt = 'Bold Ideas: websites, AI receptionists, automation and AI video for your business';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const navy = '#072a52';
const gold = '#f9ba51';
const paper = '#f6f4ee';

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/boldideas_logo.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: paper, padding: '64px 72px', borderBottom: `24px solid ${gold}` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
        <img src={logoSrc} width={300} height={128} alt="" />
        <div style={{ display: 'flex', marginTop: 'auto', fontSize: 68, fontWeight: 800, lineHeight: 1.05, color: navy, letterSpacing: '-0.02em', maxWidth: 980 }}>
          The website and AI partner for your business
        </div>
        <div style={{ display: 'flex', marginTop: 28, fontSize: 30, color: '#3d5168' }}>
          Websites · AI receptionists · Automation · AI video. Prices in {PRICE_CURRENCIES}.
        </div>
      </div>
    ),
    size,
  );
}
