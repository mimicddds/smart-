
import { useState } from "react"

type ModulosProps = {
  onVoltar: () => void
  onAbrirDesafio: () => void
}

type Aula = {
  titulo: string
  descricao: string
  duracao: string
}

type Modulo = {
  id: number
  titulo: string
  descricao: string
  categoria: string
  nivel: string
  duracao: string
  aulas: Aula[]
}

const modulos: Modulo[] = [
  {
    id: 1,
    titulo: "PHISHING",
    descricao:
      "Aprenda a reconhecer mensagens fraudulentas, links suspeitos e tentativas de roubo de informações.",
    categoria: "SECURITY AWARENESS",
    nivel: "INICIANTE",
    duracao: "25 MIN",
    aulas: [
      {
        titulo: "Introdução ao Phishing",
        descricao: "Entenda o conceito e os objetivos desse tipo de fraude.",
        duracao: "5 min",
      },
      {
        titulo: "Identificando mensagens suspeitas",
        descricao: "Reconheça sinais de alerta em e-mails e mensagens.",
        duracao: "8 min",
      },
      {
        titulo: "Links, anexos e remetentes",
        descricao: "Aprenda a avaliar mensagens antes de interagir.",
        duracao: "7 min",
      },
      {
        titulo: "Proteção contra Phishing",
        descricao: "Conheça boas práticas para proteger suas contas.",
        duracao: "5 min",
      },
    ],
  },
  {
    id: 2,
    titulo: "SENHAS E AUTENTICAÇÃO",
    descricao:
      "Descubra como proteger contas, criar senhas seguras e utilizar autenticação multifator.",
    categoria: "ACCOUNT SECURITY",
    nivel: "INICIANTE",
    duracao: "30 MIN",
    aulas: [
      {
        titulo: "Como funciona a autenticação",
        descricao: "Conheça os fatores de autenticação e sua importância.",
        duracao: "6 min",
      },
      {
        titulo: "Senhas fortes e únicas",
        descricao: "Entenda como criar e armazenar senhas com segurança.",
        duracao: "8 min",
      },
      {
        titulo: "Autenticação multifator",
        descricao: "Aprenda como MFA aumenta a proteção das contas.",
        duracao: "8 min",
      },
      {
        titulo: "Gerenciadores de senhas",
        descricao: "Conheça ferramentas para organizar credenciais.",
        duracao: "8 min",
      },
    ],
  },
  {
    id: 3,
    titulo: "ENGENHARIA SOCIAL",
    descricao:
      "Entenda como manipulações psicológicas são utilizadas para obter informações ou acesso.",
    categoria: "HUMAN SECURITY",
    nivel: "INTERMEDIÁRIO",
    duracao: "35 MIN",
    aulas: [
      {
        titulo: "O fator humano na segurança",
        descricao: "Entenda por que pessoas são alvo de ataques.",
        duracao: "7 min",
      },
      {
        titulo: "Técnicas de manipulação",
        descricao: "Reconheça urgência, autoridade e pressão emocional.",
        duracao: "10 min",
      },
      {
        titulo: "Pretexting e impersonação",
        descricao: "Identifique situações de falsa identidade.",
        duracao: "8 min",
      },
      {
        titulo: "Como se proteger",
        descricao: "Aprenda a verificar solicitações e reportar incidentes.",
        duracao: "10 min",
      },
    ],
  },
  {
    id: 4,
    titulo: "CONTENT INJECTION",
    descricao:
      "Conheça os riscos de conteúdos não confiáveis e a importância da validação de dados.",
    categoria: "WEB SECURITY",
    nivel: "INTERMEDIÁRIO",
    duracao: "40 MIN",
    aulas: [
      {
        titulo: "Introdução à segurança web",
        descricao: "Conheça os principais riscos de aplicações web.",
        duracao: "8 min",
      },
      {
        titulo: "Entrada de dados não confiável",
        descricao: "Entenda por que validar dados é fundamental.",
        duracao: "10 min",
      },
      {
        titulo: "Contexto e interpretação de conteúdo",
        descricao: "Conheça os riscos de conteúdo interpretado indevidamente.",
        duracao: "10 min",
      },
      {
        titulo: "Prevenção e boas práticas",
        descricao: "Conheça princípios de desenvolvimento seguro.",
        duracao: "12 min",
      },
    ],
  },
]

function Modulos({ onVoltar, onAbrirDesafio }: ModulosProps) {
  const [moduloSelecionado, setModuloSelecionado] =
    useState<Modulo | null>(null)

  const [aulaSelecionada, setAulaSelecionada] = useState<number | null>(null)

  function voltarCatalogo() {
    setModuloSelecionado(null)
    setAulaSelecionada(null)
  }

  return (
    <main className="min-h-screen bg-[#080C14] px-6 py-8 text-[#E5F3FF]">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs tracking-[0.3em] text-[#19C8F5]">
              SECURITY_SMART // ACADEMY
            </p>

            <h1 className="text-3xl font-bold tracking-wider">
              {moduloSelecionado ? (
                <>
                  COURSE <span className="text-[#19C8F5]">DETAILS</span>
                </>
              ) : (
                <>
                  LEARNING <span className="text-[#19C8F5]">PATHS</span>
                </>
              )}
            </h1>

            <p className="mt-2 text-sm text-[#8FA3BC]">
              {moduloSelecionado
                ? "Explore o conteúdo e avance em sua jornada."
                : "Aprenda. Pratique. Evolua."}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onVoltar}
              className="border border-[#26364D] px-5 py-3 text-xs tracking-wider text-[#A8B8CC] transition hover:border-[#19C8F5] hover:text-[#19C8F5]"
            >
              ← VOLTAR AO PAINEL
            </button>

            {moduloSelecionado && (
              <button
                onClick={voltarCatalogo}
                className="border border-[#26364D] px-5 py-3 text-xs tracking-wider text-[#A8B8CC] transition hover:border-[#19C8F5] hover:text-[#19C8F5]"
              >
                ← CATÁLOGO
              </button>
            )}
          </div>
        </header>

        {!moduloSelecionado ? (
          <>
            {/* RESUMO */}
            <section className="mb-8 grid gap-4 md:grid-cols-3">
              <div className="border border-[#26364D] bg-[#0B1524] p-5">
                <p className="text-xs tracking-widest text-[#8FA3BC]">
                  CURSOS DISPONÍVEIS
                </p>
                <p className="mt-3 text-3xl font-bold text-[#19C8F5]">
                  {modulos.length}
                </p>
              </div>

              <div className="border border-[#26364D] bg-[#0B1524] p-5">
                <p className="text-xs tracking-widest text-[#8FA3BC]">
                  AULAS NO CATÁLOGO
                </p>
                <p className="mt-3 text-3xl font-bold text-[#19C8F5]">
                  {modulos.reduce(
                    (total, modulo) => total + modulo.aulas.length,
                    0
                  )}
                </p>
              </div>

              <div className="border border-[#26364D] bg-[#0B1524] p-5">
                <p className="text-xs tracking-widest text-[#8FA3BC]">
                  TRILHA ATUAL
                </p>
                <p className="mt-3 text-xl font-bold">
                  CYBERSECURITY BASICS
                </p>
              </div>
            </section>

            {/* TRILHA */}
            <section className="mb-10 border border-[#19C8F5]/30 bg-[#0B1524] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs tracking-widest text-[#19C8F5]">
                    LEARNING PATH // 01
                  </p>

                  <h2 className="text-2xl font-bold">
                    Cybersecurity Fundamentals
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#8FA3BC]">
                    Construa sua base em segurança digital. Explore os cursos,
                    estude os conceitos e teste seus conhecimentos.
                  </p>
                </div>

                <span className="border border-[#19C8F5]/40 px-4 py-2 text-xs text-[#19C8F5]">
                  INICIANTE → INTERMEDIÁRIO
                </span>
              </div>
            </section>

            {/* CATÁLOGO */}
            <section>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold tracking-wider">
                  COURSE CATALOG
                </h2>

                <span className="text-xs text-[#8FA3BC]">
                  {modulos.length} CURSOS
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {modulos.map((modulo) => (
                  <article
                    key={modulo.id}
                    className="flex flex-col border border-[#26364D] bg-[#0B1524] transition hover:border-[#19C8F5]/60"
                  >
                    <div className="border-b border-[#26364D] bg-[#111D30] p-5">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-xs tracking-widest text-[#19C8F5]">
                          MODULE // {String(modulo.id).padStart(2, "0")}
                        </span>

                        <span className="border border-[#26364D] px-2 py-1 text-[10px] text-[#8FA3BC]">
                          {modulo.nivel}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold">
                        {modulo.titulo}
                      </h3>

                      <p className="mt-2 text-xs tracking-wider text-[#8FA3BC]">
                        {modulo.categoria}
                      </p>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="mb-6 text-sm leading-6 text-[#A8B8CC]">
                        {modulo.descricao}
                      </p>

                      <div className="mb-5 flex items-center justify-between text-xs text-[#8FA3BC]">
                        <span>{modulo.aulas.length} AULAS</span>
                        <span>{modulo.duracao}</span>
                      </div>

                      <button
                        onClick={() => setModuloSelecionado(modulo)}
                        className="mt-auto w-full border border-[#19C8F5] py-3 text-xs font-bold tracking-widest text-[#19C8F5] transition hover:bg-[#19C8F5] hover:text-[#080C14]"
                      >
                        EXPLORAR MÓDULO →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        ) : (
          <>
            {/* DETALHES DO MÓDULO */}
            <section className="mb-8 border border-[#26364D] bg-[#0B1524]">
              <div className="border-b border-[#26364D] bg-[#111D30] p-6">
                <p className="mb-3 text-xs tracking-widest text-[#19C8F5]">
                  MODULE // {String(moduloSelecionado.id).padStart(2, "0")}
                </p>

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold">
                      {moduloSelecionado.titulo}
                    </h2>

                    <p className="mt-2 text-xs tracking-widest text-[#8FA3BC]">
                      {moduloSelecionado.categoria}
                    </p>
                  </div>

                  <span className="border border-[#19C8F5]/40 px-3 py-2 text-xs text-[#19C8F5]">
                    {moduloSelecionado.nivel}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <p className="max-w-3xl text-sm leading-7 text-[#A8B8CC]">
                  {moduloSelecionado.descricao}
                </p>

                <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#8FA3BC]">
                  <span>{moduloSelecionado.aulas.length} AULAS</span>
                  <span>•</span>
                  <span>{moduloSelecionado.duracao}</span>
                </div>
              </div>
            </section>

            {/* LISTA DE AULAS */}
            <section className="mb-8">
              <div className="mb-5">
                <p className="text-xs tracking-widest text-[#19C8F5]">
                  COURSE CONTENT
                </p>

                <h2 className="mt-2 text-xl font-bold">
                  Conteúdo do módulo
                </h2>
              </div>

              <div className="space-y-3">
                {moduloSelecionado.aulas.map((aula, index) => (
                  <button
                    key={aula.titulo}
                    onClick={() =>
                      setAulaSelecionada(
                        aulaSelecionada === index ? null : index
                      )
                    }
                    className={`w-full border p-5 text-left transition ${
                      aulaSelecionada === index
                        ? "border-[#19C8F5] bg-[#111D30]"
                        : "border-[#26364D] bg-[#0B1524] hover:border-[#19C8F5]/50"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className="flex h-9 w-9 items-center justify-center border border-[#26364D] text-sm text-[#19C8F5]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div>
                          <h3 className="font-bold">
                            {aula.titulo}
                          </h3>

                          <p className="mt-1 text-xs text-[#8FA3BC]">
                            {aula.duracao}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs text-[#19C8F5]">
                        {aulaSelecionada === index ? "−" : "+"}
                      </span>
                    </div>

                    {aulaSelecionada === index && (
                      <div className="mt-5 border-t border-[#26364D] pt-4">
                        <p className="text-sm leading-6 text-[#A8B8CC]">
                          {aula.descricao}
                        </p>

                        <p className="mt-3 text-xs text-[#52647B]">
                          CONTEÚDO EDUCACIONAL // AULA {index + 1}
                        </p>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* DESAFIO */}
            <section className="border border-[#19C8F5]/30 bg-[#0B1524] p-6">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div>
                  <p className="text-xs tracking-widest text-[#19C8F5]">
                    KNOWLEDGE CHECK
                  </p>

                  <h2 className="mt-2 text-xl font-bold">
                    Teste seus conhecimentos
                  </h2>

                  <p className="mt-2 text-sm text-[#8FA3BC]">
                    Aplique o que aprendeu em um desafio interativo.
                  </p>
                </div>

                <button
                  onClick={onAbrirDesafio}
                  className="bg-[#19C8F5] px-6 py-3 text-sm font-bold tracking-wider text-[#080C14] transition hover:bg-[#7BE3FF]"
                >
                  INICIAR DESAFIO →
                </button>
              </div>
            </section>
          </>
        )}

        <footer className="mt-10 text-center text-xs tracking-wider text-[#52647B]">
          SECURITY_SMART // LEARN // PRACTICE // PROTECT
        </footer>
      </div>
    </main>
  )
}

export default Modulos
