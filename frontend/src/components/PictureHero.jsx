import WideImage from "./WideImage";

/* Hero whose visible text is part of the picture. `children` holds the same
   text for screen readers and search engines; `links` are the clickable areas
   over the drawn buttons: [href, label, left, top, width, height]. */
export default function PictureHero({ image, small, links, children }) {
  return (
    <section
      style={{
        position: "relative",
        height: "min(38vw, 620px)",
        minHeight: 420,
        background: "#031b42",
      }}
    >
      <WideImage small={small} large={image} className="absolute inset-0 h-full w-full object-contain" />
      <div className="sr-only">{children}</div>
      {links.map(([href, label, left, top, width, height]) => (
        <a key={href} href={href} aria-label={label} style={{ position: "absolute", left, top, width, height, zIndex: 2, borderRadius: 12 }} />
      ))}
    </section>
  );
}
