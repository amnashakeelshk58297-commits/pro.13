import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      background: "#0066cc",
      color: "white"
    }}>
      <h2>City Hospital 🏥</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link href="/" style={{ color: "white" }}>Home</Link>
        <Link href="/services" style={{ color: "white" }}>Services</Link>
        <Link href="/contact" style={{ color: "white" }}>Contact</Link>
      </div>
    </nav>
  );
}