"use client";
import { Paragraph } from "@/components/Paragraph";
import Image from "next/image";
import React from "react";

import { motion } from "framer-motion";

export default function About() {
  const images = [
    "https://res.cloudinary.com/dejxspajc/image/upload/v1739659974/me1_eobcza.jpg",
    "https://res.cloudinary.com/dejxspajc/image/upload/v1739659974/me3_m9p6ez.jpg",
    "https://res.cloudinary.com/dejxspajc/image/upload/v1739659976/mern_jj9njf.png",
    "https://res.cloudinary.com/dejxspajc/image/upload/v1739659974/me2_zobeon.jpg",
  ];
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 my-10">
        {images.map((image, index) => (
          <motion.div
            key={image}
            initial={{
              opacity: 0,
              y: -50,
              rotate: 0,
            }}
            animate={{
              opacity: 1,
              y: 0,
              rotate: index % 2 === 0 ? 3 : -3,
            }}
            transition={{ duration: 0.2, delay: index * 0.1 }}
          >
            <Image
              src={image}
              width={200}
              height={400}
              alt={`Mithlesh Sharma - ${["portrait photo", "profile photo", "MERN stack developer", "developer photo"][index]}`}
              className="rounded-md object-cover transform rotate-3 shadow-xl block w-full h-40 md:h-60 hover:rotate-0 transition duration-200"
            />
          </motion.div>
        ))}
        {/* 
        // <Image
        //   src="https://images.unsplash.com/photo-1692544350322-ac70cfd63614?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw1fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60"
        //   width={200}
        //   height={400}
        //   alt="about"
        //   className="rounded-md object-cover transform rotate-3 shadow-xl block w-full h-40 md:h-60 hover:rotate-0 transition duration-200"
        // />
        // <Image
        //   src="https://images.unsplash.com/photo-1692374227159-2d3592f274c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw4fHx8ZW58MHx8fHx8&auto=format&fit=crop&w=800&q=60"
        //   width={200}
        //   height={400}
        //   alt="about"
        //   className="rounded-md object-cover transform -rotate-3 shadow-xl block w-full h-40 md:h-60  hover:rotate-0 transition duration-200"
        // />
        // <Image
        //   src="https://images.unsplash.com/photo-1692005561659-cdba32d1e4a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHwxOHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60"
        //   width={200}
        //   height={400}
        //   alt="about"
        //   className="rounded-md object-cover transform rotate-3 shadow-xl block w-full h-40 md:h-60  hover:rotate-0 transition duration-200"
        // />
        // <Image
        //   src="https://images.unsplash.com/photo-1692445381633-7999ebc03730?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHwzM3x8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=60"
        //   width={200}
        //   height={400}
        //   alt="about"
        //   className="rounded-md object-cover transform -rotate-3 shadow-xl block w-full h-40 md:h-60  hover:rotate-0 transition duration-200"
        // /> */}
      </div>

      <div className="max-w-4xl">
        <Paragraph className=" mt-4">
          Hey there, I&apos;m Mithlesh Sharma, a product engineer who loves turning
          ideas into real, scalable products. I build things that people actually
          use, and I care about making them fast, clean, and enjoyable.
        </Paragraph>
        <Paragraph className=" mt-4">
          I&apos;m currently working as an Associate Software Product Engineer at{" "}
          <strong>Atobic Technologies</strong>, where I&apos;ve built everything from
          background verification platforms to a WhatsApp-based citizen services
          prototype for the Uttarakhand Government. I also built{" "}
          <strong>SportsFan360</strong>, a cross-platform mobile app for cricket
          fans featuring live video streaming, fantasy squad auctions, social
          feeds, and community chat, serving a growing user base.
        </Paragraph>
        <Paragraph className=" mt-4">
          Before Atobic, I spent close to a year at <strong>EssayChecker.ai</strong>{" "}
          as a web developer, where I shipped features used by 10,000+ students:
          from AI-powered essay feedback to full-length IELTS mock tests with
          real-time audio integration. I also integrated Razorpay payments and
          built a multi-account B2B management system.
        </Paragraph>
        <Paragraph className=" mt-4">
          On the side, I&apos;ve built <strong>SparkUp</strong> (a full-stack
          networking platform deployed on AWS with real-time chat and payments),{" "}
          <strong>MovieMentor</strong> (AI-powered movie recommendations), and
          several other projects. I&apos;ve solved 300+ DSA problems, hold Institute
          Rank 1 on GeeksForGeeks, and I&apos;m a 5-star coder on HackerRank.
        </Paragraph>


      </div>
    </div>
  );
}
