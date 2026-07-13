import * as React from "react";
import { cn } from "@/lib/utils"; // Your utility for merging class names

// Define the props for the DestinationCard component
interface DestinationCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  location: string;
  flag?: string;
  stats: string;
  href: string;
  themeColor: string; // e.g., "150 50% 25%" for a deep green
}

const DestinationCard = React.forwardRef<HTMLDivElement, DestinationCardProps>(
  ({ className, imageUrl, location, flag, stats, href, themeColor, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("group w-full h-full", className)}
        {...props}
      >
        <a
          href={href}
          className="block cursor-pointer"
          aria-label={`Explore details for ${location}`}
        >
          {/* Image Box conforming to prompt's design: rounded-lg with hover shift */}
          <div className="relative overflow-hidden rounded-lg bg-neutral-900 border border-neutral-800/80 mb-3 transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1">
            <img
              src={imageUrl}
              alt={location}
              referrerPolicy="no-referrer"
              className="w-full h-[320px] sm:h-[350px] object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-4 flex flex-col justify-between text-white">
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">MUJ SPECIFICATION</h3>
                <p className="text-[11px] text-white/80 font-mono mt-0.5 leading-relaxed">{stats}</p>
              </div>
              <p className="text-xs font-semibold tracking-wider uppercase text-neutral-300">BUILT ON TRUST</p>
            </div>
          </div>
          {/* Label outside image conforming to prompt's design */}
          <div className="flex items-center gap-2 px-0 mt-2">
            <h4 className="font-sans font-semibold text-white text-sm sm:text-sm md:text-sm lg:text-sm xl:text-base leading-tight tracking-tight group-hover:text-[#FF1E27] transition-colors">
              {location}
            </h4>
          </div>
        </a>
      </div>
    );
  }
);
DestinationCard.displayName = "DestinationCard";

export { DestinationCard };
