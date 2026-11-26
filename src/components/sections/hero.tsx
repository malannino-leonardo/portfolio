import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, Github, Linkedin } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen pointer-events-none overflow-hidden")}>
      <div className="grid md:grid-cols-2 pointer-events-none w-full max-w-full">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2] pointer-events-none",
            "col-span-1 w-full max-w-full",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-24 sm:pt-28 sm:pb-16 px-4 sm:px-6 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          {!isLoading && (
            <div className="flex flex-col w-full max-w-full items-center md:items-start">
              <div className="w-full max-w-full flex flex-col items-start md:max-w-2xl">
                <BlurIn delay={0.7}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-thin text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display sm:text-xl md:text-xl bg-clip-text"
                    )}
                  >
                    Hi, I am
                    <br className="md:hidden" />
                  </p>
                </BlurIn>

                <BlurIn delay={1}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "leading-none font-thin text-transparent text-slate-800 text-left tracking-tight",
                          "text-[clamp(1.9rem,8vw,4.5rem)] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl",
                          "cursor-default text-edge-outline font-display max-w-full ml-0 md:-ml-[6px]"
                        )}
                      >
                        <span className="whitespace-nowrap inline-block">
                          {config.author.split(" ")[0]}
                        </span>
                        <br />
                        <span className="whitespace-nowrap inline-block">
                          {config.author.split(" ")[1]}
                        </span>
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      theres something waiting for you in devtools
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>
                {/* <div className="md:block hidden bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 w-screen h-px animate-fade-right animate-glow" /> */}
                <BlurIn delay={1.2}>
                  <p
                    className={cn(
                      "md:self-start md:mt-4 font-thin text-sm sm:text-lg md:text-xl text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display bg-clip-text"
                    )}
                  >
                    A Full Stack Web Developer
                  </p>
                </BlurIn>
              </div>
              <div className="mt-8 flex flex-col gap-3 w-full max-w-xs md:max-w-none md:w-fit">
                <Link
                  href="/resume"
                  className="w-full"
                >
                  <BoxReveal delay={2} width="100%">
                    <Button className="flex items-center gap-2 w-full">
                      <File size={24} aria-hidden="true" />
                      <p>Resume</p>
                    </Button>
                  </BoxReveal>
                </Link>
                <div className="md:self-start flex flex-wrap gap-2 sm:gap-3 items-center">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link href={"#contact"}>
                        <Button
                          variant={"outline"}
                          className="block w-full overflow-hidden"
                        >
                          Hire Me
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Let&apos;s discuss your project</p>
                    </TooltipContent>
                  </Tooltip>
                  <div className="flex items-center h-full gap-2">
                    <Link
                      href={config.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub (opens in a new tab)"
                      className="cursor-can-hover"
                    >
                      <Button variant={"outline"}>
                        <SiGithub size={24} aria-hidden="true" />
                      </Button>
                    </Link>
                    <Link
                      href={config.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn (opens in a new tab)"
                      className="cursor-can-hover"
                    >
                      <Button variant={"outline"}>
                        <FaLinkedin size={24} aria-hidden="true" />
                      </Button>
                    </Link>
                    <Link
                      href={config.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram (opens in a new tab)"
                    >
                      <Button variant={"outline"}>
                        <SiInstagram size={24} aria-hidden="true" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
