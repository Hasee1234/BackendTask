import Link from "next/link";

export default function HomePage() {
  return (
    <div style={{ marginTop: "100px" }}>
      <h1>Next.js Auth System</h1>
      <p>Login, Register, Dashboard with JWT / Session</p>
      <div>
        <Link href="/login">
          <button>Login</button>
        </Link>
        <Link href="/register">
          <button>Register</button>
        </Link>
      </div>
    </div>
  );
}