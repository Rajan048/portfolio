import { useEffect } from "react";
import { RESUME_URL } from "../constants/resume.js";

export default function ResumeRedirect() {
  useEffect(() => {
    window.open(RESUME_URL, "_blank", "noopener,noreferrer");
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-primary text-accent">
      <div className="text-center">
        <p className="text-lg">Redirecting to resume...</p>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block underline"
        >
          Open resume
        </a>
      </div>
    </div>
  );
}
