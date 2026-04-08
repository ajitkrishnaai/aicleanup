import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-navy text-white/60 py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-4 text-sm text-center">
        <p>
          This prototype is open source — fork it and build on it.{" "}
          <a
            href="https://github.com/ajitkrishnaai/aicleanup"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber hover:text-amber-hover transition-colors underline underline-offset-2"
          >
            View on GitHub
          </a>
        </p>
        <p>
          I help businesses solve real problems quickly and integrate AI where it
          makes sense.{" "}
          <a
            href="https://ajitkrishna.com/services"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber hover:text-amber-hover transition-colors underline underline-offset-2"
          >
            Learn more
          </a>
        </p>
        <div className="pt-4 border-t border-white/10 text-white/40">
          <p>&copy; {new Date().getFullYear()} AI Cleanup Insurance. A prototype by Ajit Krishna.</p>
        </div>
      </div>
    </footer>
  );
}
