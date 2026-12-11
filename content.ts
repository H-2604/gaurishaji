/* =============================================================
   ALL SITE CONTENT LIVES HERE.
   Photos go in /public, then reference them below by path.
   Anything in [brackets] is a placeholder to replace.
   ============================================================= */

export const site = {
  name: "Gauri Shaji",
  role: "Makeup & Hair Artist",
  location: "Dubai",
  intro:
    "Bridal, editorial, glam and creative looks, each built around the person in the chair.",
  email: "hello@example.com", // [replace]
  instagram: "gauri.shaji", // [check handle]
  cv: "/Gauri-Shaji-CV.pdf", // put the PDF in /public with this name
};

/* Hero photo: the one look she'd want people to see first */
export const heroImage = { src: "/looks/look-01.jpeg", alt: "Signature look by Gauri Shaji" };

/* 10–14 looks. Order here = order on the site. */
export const looks = [
  { src: "/looks/look-02.jpg", title: "", tag: "Glam" },
  { src: "/looks/look-03.jpg", title: "", tag: "Bridal" },
  { src: "/looks/look-04.jpg", title: "", tag: "Natural" },
  { src: "/looks/look-05.jpg", title: "", tag: "Editorial" },
  { src: "/looks/look-06.jpg", title: "", tag: "Hair" },
  { src: "/looks/look-07.jpg", title: "", tag: "Glam" },
  { src: "/looks/look-08.jpg", title: "", tag: "Editorial" },
  { src: "/looks/look-09.jpg", title: "", tag: "Creative" },
  { src: "/looks/look-10.jpg", title: "", tag: "Hair" },
  { src: "/looks/look-11.jpg", title: "", tag: "Bridal" },
];

/* Photos of Gauri herself */
export const portrait = { src: "/gauri/portrait.jpg", alt: "Gauri Shaji" };
export const setup = { src: "/gauri/setup.jpg", alt: "Gauri's makeup station" };

/* Behind the chair: working photos and short clips (mp4, muted, under ~10 MB each) */
export const working = [
  { type: "video", src: "/clips/clip-1.MOV", poster: "/clips/clip-1.jpg", alt: "Gauri at work, clip one" },
  { type: "image", src: "/clips/clip-1.jpg", alt: "Gauri working on a client" },
  { type: "image", src: "/clips/clip-2.jpg", alt: "Gauri styling hair" },
  { type: "video", src: "/clips/clip-2.MOV", poster: "/clips/clip-2.jpg", alt: "Gauri at work, clip two" },
] as const;

export const about = {
  paragraphs: [
  "Gauri is a makeup and hair artist in Dubai, graduating from L'Amour Institute of Beauty in December 2026. Her style is fashion-forward, bold and elegant, always made to enhance each individual's natural beauty.",
  "She loves making everyone in her chair look and feel beautiful. She works freelance for events and private clients, and hopes to build her own brand one day.",
  ],
  skills: [
  ],
};

export const experience = [
  { when: "[2025 – now]", role: "[Freelance makeup and hair artist]", where: "[Clients, brands or events]" },
  { when: "[2024]", role: "[Role]", where: "[Salon, studio or production]" },
  { when: "2026", role: "Hair and Makeup Beauty", where: "L'Amour Institute of Beauty" },
];
