"use client";

import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const items = [
  {
    title: "Absolute Engineering Precision",
    quote: "MUJ Construction delivered SCBD Tower A three weeks ahead of schedule with flawless precision. Their engineering coordination is unmatched.",
    author: "Marcus Vance",
    role: "VP of Infrastructure, Capital Group",
    initials: "MV",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    title: "Carbon-Neutral Infrastructure",
    quote: "Their commitment to carbon-neutral specifications allowed us to secure our LEED certification effortlessly. They are the future of general contracting.",
    author: "Dr. Sarah Lin",
    role: "Director, GreenCity Developments",
    initials: "SL",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    title: "Elite Operational Compliance",
    quote: "Outstanding transparent material reports and field compliance. MUJ is the only EPC builder we trust for our automated cleanroom expansions.",
    author: "Hadi Wijaya",
    role: "Director of Operations, Micro-Tech ID",
    initials: "HW",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  },
  {
    title: "Accelerated Transit Design",
    quote: "The East Station Giga-Hub required intricate platform alignment and zero-interrupt scheduling. MUJ handled the logistical challenges masterfully.",
    author: "Bambang Hermawan",
    role: "Chief of Infrastructure, PT Kereta Transit",
    initials: "BH",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
  },
  {
    title: "Heavy-Civil Masterclass",
    quote: "Spanning deep river beds with pre-stressed composite materials. The Sundial Crossing Bridge remains a model for regional logistics pipelines.",
    author: "Ir. Ahmad Fauzi",
    role: "Senior Advisor, Department of Transportation",
    initials: "AF",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&auto=format&fit=crop"
  }
];

function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    const timer = setTimeout(() => {
      if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
        setCurrent(0);
        api.scrollTo(0);
      } else {
        api.scrollNext();
        setCurrent(current + 1);
      }
    }, 4000);

    return () => clearTimeout(timer);
  }, [api, current]);

  return (
    <div className="w-full">
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent className="-ml-4">
          {items.map((item, index) => (
            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3" key={index}>
              <div className="bg-neutral-950/90 border border-neutral-900/50 rounded-sm h-full p-6 aspect-[4/3] sm:aspect-video flex justify-between flex-col group hover:border-neutral-700/60 transition-colors duration-300 shadow-lg shadow-black/30 relative overflow-hidden">
                <Quote className="absolute top-6 right-6 h-8 w-8 text-neutral-800 opacity-40 group-hover:text-[#0156C5] group-hover:opacity-10 transition-all duration-300 pointer-events-none" />
                
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col">
                    <h3 className="font-display font-extrabold text-xs sm:text-sm text-white tracking-widest uppercase mb-2 group-hover:text-[#FF1E27] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-sans font-medium italic">
                      "{item.quote}"
                    </p>
                  </div>
                </div>

                <div className="border-t border-neutral-900/60 pt-4 flex items-center gap-3">
                  <Avatar className="h-8 w-8 border border-neutral-800">
                    <AvatarImage src={item.avatar} referrerPolicy="no-referrer" />
                    <AvatarFallback className="font-mono text-[10px] font-bold text-[#FF1E27] bg-neutral-900">{item.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-display font-extrabold text-[10px] md:text-xs text-white uppercase tracking-wider">
                      {item.author}
                    </h4>
                    <p className="text-[9.5px] font-mono text-neutral-500 uppercase tracking-wider mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}

export { Testimonials };
