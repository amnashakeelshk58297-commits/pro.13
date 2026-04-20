import Image from "next/image";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Welcome to City Hospital 🏥</h1>
      <p>Your health is our priority</p>

      <Image src="/hospital.jpg" alt="hospital" width={400} height={250} />

      <h2 style={{ marginTop: "20px" }}>Our Features</h2>
      <p>✔ 24/7 Emergency</p>
      <p>✔ Qualified Doctors</p>
    </div>
  );
}