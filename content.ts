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
  email: "gaurishaji01@gmail.com", // [replace]
  instagram: "gaurii.shajii", // [check handle]
  cv: "/Gauri-Shaji-CV.pdf", // put the PDF in /public with this name
  whatsapp: "971582251901",
};

/* Hero photo: the one look she'd want people to see first */
export const heroImage = { src: "/looks/look-01.jpeg", alt: "Signature look by Gauri Shaji" };

/* 10–14 looks. Order here = order on the site. */
export const looks = [
  { src: "/looks/look-02.jpg", title: "", tag: "Festive Glam" },
  { src: "/looks/look-05.jpeg", title: "", tag: "Soft Glam" },
  { src: "/looks/look-12.jpeg", title: "", tag: "Arabic Glam" },
  { src: "/looks/look-06.jpeg", title: "", tag: "Graphic Liner" },
  { src: "/looks/look-07.jpg", title: "", tag: "Creative" },
  { src: "/looks/look-09.jpeg", title: "", tag: "Halloween/SFX" },
  { src: "/looks/look-08.jpeg", title: "", tag: "Runway" },
  { src: "/looks/look-10.jpg", title: "", tag: "Avant-Garde" },
  { src: "/looks/look-13.jpeg", title: "", tag: "Event" },
  { src: "/looks/look-04.jpeg", title: "", tag: "Classic Glam" },
  { src: "/looks/look-03.jpeg", title: "", tag: "Party" },
  { src: "/looks/look-14.jpeg", title: "", tag: "Engagement" },
  { src: "/looks/look-15.jpg", title: "", tag: "Bridal" },
];

export const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hi Gauri, I'd like to book a makeup/hair appointment!"
)}`;

/* Photos of Gauri herself */
export const portrait = { src: "/gauri/portrait.jpg", alt: "Gauri Shaji" };
export const setup = { src: "/gauri/working.jpg", alt: "Gauri's makeup station" };

/* Behind the chair: working photos and short clips (mp4, muted, under ~10 MB each) */
export const working = [
  { type: "video", src: "/clips/clip-1.MOV", poster: "/clips/clip-1.jpg", alt: "Gauri at work, clip one" },
  { type: "image", src: "/clips/working.jpg", alt: "Gauri working on a client" },
  { type: "image", src: "/clips/clip-2.jpg", alt: "Gauri styling hair" },
  { type: "video", src: "/clips/clip-2.MOV", poster: "/clips/clip-2.jpg", alt: "Gauri at work, clip two" },
] as const;

export const about = {
  paragraphs: [
  "Gauri is a Dubai-based Professional Makeup and Hair Artist, recognised for her creative approach to beauty, attention to detail and passion for artistry.",
  "Professionally trained at Lamour Institute of Beauty, Makeup & Hair, she specialises in creating personalised beauty looks that celebrate individuality, enhance natural features and bring each client's vision to life.",
  "With an appreciation for timeless elegance and evolving beauty trends, Gauri approaches every project with creativity, precision and professionalism. From bridal and special occasion beauty to editorial projects, fashion and creative collaborations, she is passionate about creating looks that leave a lasting impression.",
  "Gauri is available for bookings, collaborations and projects across the UAE and international destinations.",
  ],
  skills: [
  ],
};

export const experience = [
  { when: "[2026 – now]", role: "Makeup & Hair Artist", where: "Jewellery Fashion Show, Portfolio Photoshoot, Beauty World" },
  { when: "2026", role: "Brand Masterclass", where: "NARS, Bobbi Brown, Shiseido" },
  { when: "2026", role: "Hair and Makeup Artistry Professional", where: "L'Amour Institute of Beauty" },
];
