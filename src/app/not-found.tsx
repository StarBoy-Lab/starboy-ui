import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found-page">
      <h1>404</h1>
      <h2>This page could not be found.</h2>
      <p><Link href="/">Return to the home page</Link></p>
    </section>
  );
}
