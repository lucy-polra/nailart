import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 min(5vw, 48px)',
        height: 64,
        background: 'transparent',
      }}
    >
      {/* 왼쪽: 로고 + 텍스트 */}
      <Link
        href="/"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          textDecoration: 'none',
        }}
      >
        <Image
          src="/nailart.png"
          alt="Nailart AI"
          width={36}
          height={36}
          style={{ objectFit: 'contain', borderRadius: 8 }}
        />
        <span
          style={{
            color: 'white',
            fontWeight: 700,
            fontSize: '1.05rem',
            letterSpacing: '-0.01em',
          }}
        >
          Nailart
        </span>
      </Link>

      {/* 중앙: 네비게이션 링크 */}
      <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
        {(['Features', 'Pricing', 'Contact'] as const).map((item) => (
          <Link
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              color: 'rgba(255, 255, 255, 0.75)',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 500,
            }}
          >
            {item}
          </Link>
        ))}
      </div>

      {/* 우측: Get Started 버튼 */}
      <a
        href="#"
        style={{
          padding: '8px 20px',
          borderRadius: 30,
          background: 'linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,.06))',
          color: 'white',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '0.9rem',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.24), 0 4px 16px rgba(0,0,0,.2)',
          backdropFilter: 'blur(6px)',
          whiteSpace: 'nowrap',
        }}
      >
        Get Started
      </a>
    </nav>
  );
}
