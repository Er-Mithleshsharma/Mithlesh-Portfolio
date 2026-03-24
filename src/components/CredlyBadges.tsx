"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const BADGE_IDS = [
  "b5ef81ad-096f-40c9-adee-a5a10b8682c9",
  "edff9057-8d74-4bb5-b5c4-df0930bd4f26",
  "83285ed6-ece6-4e14-a3cd-4b0b9529dfd3",
  "83b2f3d0-6c9d-4974-bfcf-026bea46b771",
  "c08d71be-5fed-455b-b5b7-29882bbac066",
  "2cce3b58-8c33-4994-aaad-75c002500f8f",
];

function CredlyBadge({ badgeId, index }: { badgeId: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = `<div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="${badgeId}" data-share-badge-host="https://www.credly.com"></div>`;
    const script = document.createElement("script");
    script.src = "//cdn.credly.com/assets/utilities/embed.js";
    script.async = true;
    ref.current.appendChild(script);
    return () => {
      if (ref.current) ref.current.innerHTML = "";
    };
  }, [badgeId]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.05 }}
      className="rounded-xl bg-white hover:shadow-lg transition-shadow duration-300 p-2"
    >
      <div ref={ref} />
    </motion.div>
  );
}

export function CredlyBadges() {
  return (
    <div className="flex flex-wrap gap-4 items-start justify-center">
      {BADGE_IDS.map((id, index) => (
        <CredlyBadge key={id} badgeId={id} index={index} />
      ))}
    </div>
  );
}
