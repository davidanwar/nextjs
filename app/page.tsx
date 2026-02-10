import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Hello from index page</h1>
      <Link href="/products">Go to Products Page</Link>
      <Link href="/products/items">Go to Items Page</Link>
    </div>
  );
}
