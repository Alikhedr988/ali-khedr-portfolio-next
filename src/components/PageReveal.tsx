/** The dark curtain that lifts when the page opens. Pure CSS (see .page-reveal in globals.css), so it works before any script has loaded. */
export default function PageReveal() {
  return (
    <div className="page-reveal" aria-hidden>
      <p>ALI ALSHEIKH</p>
    </div>
  );
}
