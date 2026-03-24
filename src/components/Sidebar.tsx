"use client";
import { navlinks } from "@/constants/navlinks";
import { Navlink } from "@/types/navlink";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import React, { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Heading } from "./Heading";
import { socials } from "@/constants/socials";
import { Badge } from "./Badge";
import { AnimatePresence, motion } from "framer-motion";
import { IconLayoutSidebarRightCollapse } from "@tabler/icons-react";
import { isMobile } from "@/lib/utils";

export const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  React.useEffect(() => {
    setMounted(true);
    if (!isMobile()) {
      setOpen(true);
    }
  }, []);

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            {isMobile() && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/30 z-[99] lg:hidden"
                onClick={() => setOpen(false)}
              />
            )}
            <motion.div
              initial={{ x: -200 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.2, ease: "linear" }}
              exit={{ x: -200 }}
              className="px-6  z-[100] py-10 bg-neutral-100 max-w-[14rem] lg:w-fit  fixed lg:relative  h-screen left-0 flex flex-col justify-between"
            >
              <div className="flex-1 overflow-auto">
                <SidebarHeader />
                <Navigation setOpen={setOpen} />
              </div>
              <div onClick={() => isMobile() && setOpen(false)}>
                <Badge href="/resume" text="Read Resume" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {mounted && !open && (
        <button
          className="fixed lg:hidden bottom-4 right-4 h-10 w-10 border border-neutral-300 rounded-full backdrop-blur-md bg-white/70 shadow-lg flex items-center justify-center z-50 animate-sidebar-pulse"
          onClick={() => setOpen(!open)}
          aria-label="Open sidebar navigation"
        >
          <span className="absolute inset-0 rounded-full bg-sky-400 animate-sidebar-ping" />
          <IconLayoutSidebarRightCollapse className="h-5 w-5 text-neutral-700 relative z-10" />
        </button>
      )}
    </>
  );
};

export const Navigation = ({
  setOpen,
}: {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <div className="flex flex-col space-y-1 my-10 relative z-[100]">
      {navlinks.map((link: Navlink) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => isMobile() && setOpen(false)}
          className={twMerge(
            "text-secondary hover:text-primary transition duration-200 flex items-center space-x-2 py-2 px-2 rounded-md text-sm",
            isActive(link.href) && "bg-white shadow-lg text-primary"
          )}
        >
          <link.icon
            className={twMerge(
              "h-4 w-4 flex-shrink-0",
              isActive(link.href) && "text-sky-500"
            )}
          />
          <span>{link.label}</span>
        </Link>
      ))}

      <Heading as="p" className="text-sm md:text-sm lg:text-sm pt-10 px-2">
        Socials
      </Heading>
      {socials.map((link: Navlink) => (
        <Link
          key={link.href}
          href={link.href}
          className={twMerge(
            "text-secondary hover:text-primary transition duration-200 flex items-center space-x-2 py-2 px-2 rounded-md text-sm"
          )}
        >
          <link.icon
            className={twMerge(
              "h-4 w-4 flex-shrink-0",
              isActive(link.href) && "text-sky-500"
            )}
          />
          <span>{link.label}</span>
        </Link>
      ))}
    </div>
  );
};

const SidebarHeader = () => {
  return (
    <div className="flex space-x-2">
      <Image
        src="https://res.cloudinary.com/dejxspajc/image/upload/v1738278202/wfrdb2liwtpih2qecdnf.jpg"
        alt="Mithlesh Sharma - Product Engineer"
        height="40"
        width="40"
        className=" object-top rounded-full flex-shrink-0 object-cover h-10 w-10" 
      />
      <div className="flex text-sm flex-col">
        <p className="font-bold text-primary">Mithlesh sharma</p>
        <p className="font-light text-secondary">Product Engineer</p>
      </div>
    </div>
  );
};
