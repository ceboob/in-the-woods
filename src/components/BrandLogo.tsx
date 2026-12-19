type BrandLogoProps = {
  className?: string;
  onSurface?: boolean;
};

const BrandLogo = ({ className = '', onSurface = false }: BrandLogoProps) => (
  <img
    src="/brand-logo-transparent.png"
    alt="In The Woods — dom z bali, Supraśl"
    width={199}
    height={44}
    className={`brand-logo block h-auto max-w-full ${onSurface ? 'brand-logo--surface' : ''} ${className}`}
  />
);

export default BrandLogo;
