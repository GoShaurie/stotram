// Warli drawings (scripts/art/warli.py writes them to public/art/warli/). They are decoration: empty alt text, and
// loaded after the words.

const src = (name: string) => `/art/warli/${name}.svg`;

/** One still drawing. */
export function Art({
  name,
  w,
  h,
  className = "",
  eager = false,
}: {
  name: string;
  w: number;
  h: number;
  className?: string;
  eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a generated SVG; nothing for the image optimiser to do
    <img src={src(name)} alt="" width={w} height={h} loading={eager ? undefined : "lazy"} decoding="async" className={className} />
  );
}

/** A scene drawn twice with different poses; the two drawings take turns, which is the stop-motion (the swap is in
 *  app/globals.css, "Warli"). With reduced motion only the first is shown. */
export function Frames({
  name,
  w,
  h,
  className = "",
  eager = false,
}: {
  name: string;
  w: number;
  h: number;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div aria-hidden="true" className={`wl-frames ${className}`}>
      <Art name={`${name}-a`} w={w} h={h} eager={eager} className="wl-fa" />
      <Art name={`${name}-b`} w={w} h={h} eager={eager} className="wl-fb" />
    </div>
  );
}

/** The painted border: a zigzag between two lines, a dot in every tooth. */
export function Band({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`wl-band ${className}`} />;
}
