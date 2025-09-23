import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Is that avatar generated?</h1>
      <p>Many fake accounts use AI-generated faces. Check an avatar with the detector.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Generated avatars are not always malicious.</small></p>
    </main>
  );
}
