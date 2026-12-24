/** A picture of the app in the site's current theme. The browser loads only the one that is shown. */
export function Shot({ name, alt }: { name: string; alt: string }) {
  return (
    <>
      {(["light", "dark"] as const).map((theme) => (
        <img
          key={theme}
          src={`/shots/${name}-${theme}.webp`}
          alt={alt}
          width={1240}
          height={780}
          loading="lazy"
          decoding="async"
          className={`shot shot-${theme}`}
        />
      ))}
    </>
  );
}
