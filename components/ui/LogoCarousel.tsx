'use client';

import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import type { Partner } from '@/lib/data/partners';

/** Berapa lama satu logo tampil sebelum berganti. */
const CYCLE_MS = 2600;
/** Jeda mulai antar kolom, supaya pergantian tidak serempak. */
const COLUMN_STAGGER_MS = 220;
/** Ambang aman pelepasan slot keluar; harus lebih besar dari durasi swap-out. */
const SWAP_OUT_MS = 420;

/**
 * Bagi logo ke kolom secara round-robin, lalu padding kolom pendek dengan
 * elemen dari awal daftar.
 *
 * Sengaja TIDAK diacak. Versi aslinya memakai Math.random, dan itu aman di SPA
 * Vite — tapi halaman ini dirender di server lebih dulu, jadi acak berarti
 * markup server dan klien berbeda dan hidrasinya bertabrakan. Round-robin dari
 * 20 logo ke 5 kolom sudah cukup mencampur tanpa sumber ketidakpastian.
 */
function distribute(logos: Partner[], columnCount: number): Partner[][] {
  const columns: Partner[][] = Array.from({ length: columnCount }, () => []);
  logos.forEach((logo, index) => columns[index % columnCount].push(logo));

  const longest = Math.max(...columns.map((column) => column.length));
  columns.forEach((column, columnIndex) => {
    let fill = 0;
    while (column.length < longest) {
      column.push(logos[(columnIndex + fill) % logos.length]);
      fill += 1;
    }
  });

  return columns;
}

/**
 * Satu kolom yang berganti sendiri.
 *
 * Timer-nya rantai setTimeout yang menjadwalkan ulang dirinya, bukan
 * setInterval — setInterval bisa menumpuk saat tab di-throttle lalu melepas
 * beberapa tick sekaligus begitu tab kembali aktif.
 */
const LogoColumn = memo(function LogoColumn({
  logos,
  columnIndex,
  active,
}: {
  logos: Partner[];
  columnIndex: number;
  active: boolean;
}) {
  const cursorRef = useRef(0);
  const [view, setView] = useState<{ current: number; outgoing: number | null }>({
    current: 0,
    outgoing: null,
  });

  const clearOutgoing = useCallback(() => {
    setView((previous) => (previous.outgoing === null ? previous : { ...previous, outgoing: null }));
  }, []);

  useEffect(() => {
    if (!active || logos.length < 2) return;

    let cycleTimer: ReturnType<typeof setTimeout>;
    let cleanupTimer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const advance = () => {
      const from = cursorRef.current;
      cursorRef.current = from + 1;
      setView({ current: from + 1, outgoing: from });
      /* Cadangan kalau `animationend` tidak pernah datang — mis. tab tidak
         dikomposit sehingga animasinya tidak pernah benar-benar berjalan. */
      clearTimeout(cleanupTimer);
      cleanupTimer = setTimeout(clearOutgoing, SWAP_OUT_MS);
    };

    const schedule = (delay: number) => {
      cycleTimer = setTimeout(() => {
        if (cancelled) return;
        advance();
        schedule(CYCLE_MS);
      }, delay);
    };

    schedule(CYCLE_MS + columnIndex * COLUMN_STAGGER_MS);

    return () => {
      cancelled = true;
      clearTimeout(cycleTimer);
      clearTimeout(cleanupTimer);
    };
  }, [active, logos.length, columnIndex, clearOutgoing]);

  const total = logos.length;

  return (
    <div className="logocar__col">
      {view.outgoing !== null && (
        <div
          key={`out-${view.outgoing}`}
          className="logocar__slot logocar__slot--out"
          onAnimationEnd={clearOutgoing}
          aria-hidden="true"
        >
          <LogoMark logo={logos[view.outgoing % total]} />
        </div>
      )}
      <div
        key={`in-${view.current}`}
        className={`logocar__slot${view.current > 0 ? ' logocar__slot--in' : ''}`}
      >
        <LogoMark logo={logos[view.current % total]} />
      </div>
    </div>
  );
});

function LogoMark({ logo }: { logo: Partner }) {
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={200}
      height={72}
      className="logocar__img"
    />
  );
}

export function LogoCarousel({ logos, columnCount = 5 }: { logos: Partner[]; columnCount?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const columns = useMemo(() => distribute(logos, columnCount), [logos, columnCount]);

  /* Tiga gerbang: terlihat, tab aktif, dan pengguna tidak meminta motion
     dikurangi. Saat salah satunya gagal, tidak ada timer yang berjalan sama
     sekali — bukan sekadar animasi yang disembunyikan. */
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    const sync = () => setActive(visible && !document.hidden && !calm.matches);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);

    document.addEventListener('visibilitychange', sync);
    calm.addEventListener('change', sync);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      calm.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div ref={containerRef} className="logocar">
      {columns.map((column, index) => (
        <LogoColumn key={index} logos={column} columnIndex={index} active={active} />
      ))}
    </div>
  );
}
