import { logos, type LogoKey } from '../logos'

export default function Logo({ k, className = 'h-5 w-5', alt = '' }: { k: LogoKey; className?: string; alt?: string }) {
  return <img src={logos[k]} alt={alt} className={`${className} object-contain`} draggable={false} />
}
