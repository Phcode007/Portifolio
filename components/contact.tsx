import { FaEnvelope, FaFileDownload, FaGithub, FaLinkedinIn } from "react-icons/fa"
import { Reveal } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-24 md:px-8">
      <SectionTitle>Contato</SectionTitle>

      <Reveal className="mt-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-white/5 bg-white/[0.03] p-8 text-center shadow-lg shadow-black/40">
          <p className="text-lg leading-relaxed text-muted">
            Estou disponível para vagas júnior CLT — remotas. Se você tem uma oportunidade ou quer conversar
            sobre um projeto, chama por aqui:
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://drive.google.com/file/d/1TLtnv8e1d30umvQnHcIDMH7u9HLpZ6zL/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-background shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              <FaFileDownload size={16} />
              Baixar CV
            </a>
            <a
              href="mailto:phcv2002@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-7 py-3.5 font-semibold text-primary transition-colors hover:bg-primary hover:text-background"
            >
              <FaEnvelope size={16} />
              Enviar e-mail
            </a>
            <a
              href="https://www.linkedin.com/in/paulo-henrique-belarmino-ads"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-7 py-3.5 font-semibold text-primary transition-colors hover:bg-primary hover:text-background"
            >
              <FaLinkedinIn size={18} />
              LinkedIn
            </a>
            <a
              href="https://github.com/Phcode007"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-7 py-3.5 font-semibold text-primary transition-colors hover:bg-primary hover:text-background"
            >
              <FaGithub size={18} />
              GitHub
            </a>
          </div>

          <p className="mt-6 text-sm text-muted">phcv2002@gmail.com</p>
        </div>
      </Reveal>
    </section>
  )
}
