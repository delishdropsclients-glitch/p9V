import { MousePointer2 } from 'lucide-react';

export default function Logo({ size = 24, className = '' }: { size?: number, className?: string }) {
  return (
    <div className={`flex items-center gap-1 font-black italic ${className}`}>
      <MousePointer2 size={size} className="text-primary fill-primary" />
      <span className="text-white" style={{ fontSize: size * 1.2, lineHeight: 1 }}>9V</span>
    </div>
  );
}
