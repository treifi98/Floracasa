import React from 'react';

export interface InfiniteHorizontalScrollProps {
  items: React.ReactNode[];
  /** Duration in seconds for one full loop */
  speedSeconds?: number;
  className?: string;
}

const InfiniteHorizontalScroll: React.FC<InfiniteHorizontalScrollProps> = ({
  items,
  speedSeconds = 30,
  className,
}) => {
  return (
    <div className={`relative w-full  ${className ?? ''}`}>
      {/* The track */}
      <div
        className="
          flex
          min-w-max
          animate-marquee
          whitespace-nowrap
          
        "
        // override animation duration
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        {/* First copy */}
        <div className="flex items-center gap-8">
          {items.map((item, idx) => (
            <div key={`item-${idx}`} className="shrink-0">
              {item}
            </div>
          ))}
        </div>

        {/* Second copy for seamless looping */}
        <div
          className="flex items-center gap-8"
          aria-hidden="true"
        >
          {items.map((item, idx) => (
            <div key={`item-duplicate-${idx}`} className="shrink-0">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteHorizontalScroll;
