"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ButtonLink } from "./Button";

export function Hero({
  tagline,
  name,
  bio,
  cvUrl,
}: {
  tagline: string;
  name: string;
  bio: string;
  cvUrl: string | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <section ref={ref} className="px-6 py-24 sm:px-10 sm:py-32">
      <motion.div style={{ y, opacity }} className="mx-auto max-w-[1200px]">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-yellow-dark"
        >
          {tagline}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[820px] text-[2.8rem] leading-[1.05] sm:text-[4rem]"
        >
          {name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-[640px] text-[1.05rem] text-navy-2"
        >
          {bio}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <ButtonLink href="/projets">Voir les projets</ButtonLink>
          {cvUrl ? (
            <ButtonLink href={cvUrl} variant="solid">
              Télécharger le CV
            </ButtonLink>
          ) : (
            <ButtonLink href="/parcours" variant="solid">
              Voir le parcours
            </ButtonLink>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
