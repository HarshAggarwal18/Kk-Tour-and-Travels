import Link from "next/link";
export default function Missing() {
  return (
    <section className="shell content">
      <h1>We missed a turn.</h1>
      <Link className="textlink" href="/">
        Back to the journey
      </Link>
    </section>
  );
}
