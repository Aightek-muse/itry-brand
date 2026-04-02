// iTRY Brand Assets — Usage Examples
// React/TypeScript

import { GREEN, DARK_GREEN, PURPLE, NIGHTY, DEEP_BG, WHITE } from '../colors';

// Example 1: Hero Section with Dark Canvas
const HeroSection = () => (
  <section
    style={{
      background: DEEP_BG,
      color: WHITE,
      padding: '80px 40px',
      minHeight: '400px',
    }}
  >
    <h1
      style={{
        fontFamily: 'Oddval',
        fontWeight: 700,
        fontSize: '56px',
        lineHeight: '64px',
        letterSpacing: '-0.04em',
        marginBottom: '24px',
        textTransform: 'uppercase',
      }}
    >
      <span style={{ color: GREEN }}>Caps Increased</span>
    </h1>
    <p
      style={{
        fontFamily: 'Helvetica Neue LT Std',
        fontSize: '24px',
        lineHeight: '32px',
        letterSpacing: '-0.02em',
        color: WHITE,
        maxWidth: '600px',
      }}
    >
      Tokenized fund platform — Turkish Lira stablecoin focus.
      High-contrast dark canvas with lime green accents.
    </p>
  </section>
);

// Example 2: CTA Button
interface ButtonProps {
  variant?: 'green' | 'purple' | 'outline';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'green', children }) => {
  const baseStyles = {
    fontFamily: 'Helvetica Neue LT Std',
    fontWeight: 700,
    padding: '16px 32px',
    borderRadius: '4px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    textTransform: 'uppercase',
  };

  const variants = {
    green: {
      background: GREEN,
      color: NIGHTY,
    },
    purple: {
      background: PURPLE,
      color: NIGHTY,
    },
    outline: {
      background: 'transparent',
      color: WHITE,
      border: `2px solid ${WHITE}`,
    },
  };

  return (
    <button style={{ ...baseStyles, ...variants[variant] }}>
      {children}
    </button>
  );
};

// Example 3: Token Badge
interface TokenBadgeProps {
  token: 'iTRY' | 'wTRY' | 'DEX' | 'CEX';
}

const TokenBadge: React.FC<TokenBadgeProps> = ({ token }) => {
  const bgColors = {
    'iTRY': GREEN,
    'wTRY': PURPLE,
    'DEX': DARK_GREEN,
    'CEX': NIGHTY,
  };

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: bgColors[token],
        color: WHITE,
        padding: '8px 16px',
        borderRadius: '24px',
        fontFamily: 'Helvetica Neue LT Std',
        fontSize: '14px',
        fontWeight: 600,
      }}
    >
      {/* Token icon would go here from logos/svg/ */}
      <span>{token}</span>
    </div>
  );
};

// Example 4: Social Media Card
const SocialCard: React.FC<{ headline: string; label: string }> = ({ headline, label }) => (
  <div
    style={{
      background: `linear-gradient(135deg, ${NIGHTY} 0%, ${DEEP_BG} 100%)`,
      border: `1px solid ${GREEN}`,
      borderRadius: '16px',
      padding: '40px',
      fontFamily: 'Helvetica Neue LT Std',
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    {/* Glow effect */}
    <div
      style={{
        position: 'absolute',
        top: '-50%',
        right: '-20%',
        width: '200px',
        height: '200px',
        background: `radial-gradient(circle, ${GREEN}22 0%, transparent 70%)`,
        pointerEvents: 'none',
      }}
    />
    
    <h2
      style={{
        fontFamily: 'Oddval',
        fontSize: '40px',
        lineHeight: '48px',
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
        color: WHITE,
        marginBottom: '16px',
      }}
    >
      {headline}
    </h2>
    <p
      style={{
        fontSize: '16px',
        lineHeight: '24px',
        color: GREEN,
        textTransform: 'uppercase',
        letterSpacing: '0.02em',
      }}
    >
      {label}
    </p>
  </div>
);

export { HeroSection, Button, TokenBadge, SocialCard };
