"use client";

import { Copy, Instagram, Linkedin } from "lucide-react";
import { play } from "cuelume";

const instagramUrl = "https://www.instagram.com/i_am_nesky/";
const linkedInUrl = "https://www.linkedin.com/in/newmanogbo/";
const resumeUrl = "/resume/newman-ogbo-resume.pdf";

export function Footer() {
  const email = "Newman.ogbo.s@gmail.com";
  const copy = async () => {
    await navigator.clipboard.writeText(email);
    play("success");
  };

  return <footer className="footer">
    <div className="f-footer-top">
      <span className="footer-social-label">Find me on</span>
      <div className="footer-socials">
        <a href={instagramUrl} target="_blank" rel="noreferrer" data-cuelume-hover="tick" data-cuelume-release aria-label="Instagram"><Instagram /></a>
        <a href={linkedInUrl} target="_blank" rel="noreferrer" data-cuelume-hover="tick" data-cuelume-release aria-label="LinkedIn"><Linkedin /></a>
      </div>
      <nav>
        <a href="/" data-cuelume-hover="tick" data-cuelume-release="page">Home</a>
        <a href={resumeUrl} target="_blank" rel="noreferrer" data-cuelume-hover="tick" data-cuelume-release>My CV</a>
        <a href="/about" data-cuelume-hover="tick" data-cuelume-release="page">About Me</a>
      </nav>
    </div>
    <div className="f-email">
      <strong>Newman.ogbo.s@<wbr />gmail.com</strong>
      <button data-cuelume-press onClick={copy}><Copy /> Copy</button>
    </div>
    <div className="f-footer-bottom"><span>With 💜 by <b>Newman</b> 2026</span><span>V2 · Portfolio</span></div>
  </footer>;
}
