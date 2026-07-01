import { Download } from "lucide-react";

export default function ResumeButton() {
  return (
    <a
      href="/resume/Ivan_Kibet_Resume.pdf"
      download
      className="
      glass
      rounded-xl
      px-6
      py-4
      flex
      items-center
      gap-3
      border
      border-cyan-400/20
      hover:bg-cyan-500/20
      transition
      "
    >
      <Download />

      Access Personnel File
    </a>
  );
}