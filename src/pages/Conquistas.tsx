
import { useEffect, useState } from "react"
import { supabase } from "../lib/supabase"

type Missao = {
  id: string
  title: string
  category: string
}

type Tentativa = {
  mission_id: string
  completed: boolean
}

type Props = {
  onVoltar: () => void
  onLogout: () => void
}

type Conquista = {
  id: string
  nome: string
  descricao: string
  categoria: string
  icone: string
  atual: number
  objetivo: number
  desbloqueada: boolean
}

export default function Conquistas({
  onVoltar,
  onLogout,
}: Props) {
  const [missoes, setMissoes] = useState<Missao[]>([])
  const [tentativas, setTentativas] = useState<Tentativa[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")

  useEffect(() => {
    let ativo = true

    async function carregar() {
      try {
        const {
          data: { user },
          error: erroUsuario,
        } = await supabase.auth.getUser()

        if (erroUsuario) throw erroUsuario
        if (!user) throw new Error("Sessão não encontrada.")

        const [
          { data: dadosMissoes, error: erroMissoes },
          { data: dadosTentativas, error: erroTentativas },
        ] = await Promise.all([
          supabase
            .from("missions")
            .select("id, title, category")
            .eq("is_active", true),

          supabase
            .from("mission_attempts")
            .select("mission_id, completed")
            .eq("student_id", user.id),
        ])

        if (erroMissoes) throw erroMissoes
        if (erroTentativas) throw erroTentativas

        if (ativo) {
          setMissoes((dadosMissoes ?? []) as Missao[])
          setTentativas((dadosTentativas ?? []) as Tentativa[])
        }
      } catch (e) {
        if (ativo) {
          setErro(
            e instanceof Error
              ? e.message
              : "Erro ao carregar conquistas."
          )
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    void carregar()

    return () => {
      ativo = false
    }
  }, [])

  const concluidas = new Set(
    tentativas
      .filter((tentativa) => tentativa.completed)
      .map((tentativa) => tentativa.mission_id)
  )

  const totalMissoes = missoes.length

  const totalConcluidas = missoes.filter((missao) =>
    concluidas.has(missao.id)
  ).length

  function progressoCategoria(categoria: string) {
    const lista = missoes.filter(
      (missao) => missao.category === categoria
    )

    const feitas = lista.filter((missao) =>
      concluidas.has(missao.id)
    ).length

    return {
      atual: feitas,
      objetivo: lista.length,
      completa: lista.length > 0 && feitas === lista.length,
    }
  }

  const phishing = progressoCategoria("phishing")
  const senhas = progressoCategoria("senhas")
  const engenhariaSocial = progressoCategoria("engenharia_social")

  const conquistas: Conquista[] = [
    {
      id: "primeiro-passo",
      nome: "PRIMEIRO PASSO",
      descricao: "Conclua sua primeira missão.",
      categoria: "INICIANTE",
      icone: "◈",
      atual: Math.min(totalConcluidas, 1),
      objetivo: 1,
      desbloqueada: totalConcluidas >= 1,
    },
    {
      id: "phishing",
      nome: "ESPECIALISTA EM PHISHING",
      descricao: "Conclua todas as missões de phishing.",
      categoria: "PHISHING",
      icone: "⌁",
      atual: phishing.atual,
      objetivo: phishing.objetivo,
      desbloqueada: phishing.completa,
    },
    {
      id: "senhas",
      nome: "GUARDIÃO DAS SENHAS",
      descricao: "Conclua todas as missões sobre senhas.",
      categoria: "SENHAS",
      icone: "⌑",
      atual: senhas.atual,
      objetivo: senhas.objetivo,
      desbloqueada: senhas.completa,
    },
    {
      id: "engenharia-social",
      nome: "MENTE ESTRATÉGICA",
      descricao: "Conclua todas as missões de engenharia social.",
      categoria: "ENGENHARIA SOCIAL",
      icone: "⌘",
      atual: engenhariaSocial.atual,
      objetivo: engenhariaSocial.objetivo,
      desbloqueada: engenhariaSocial.completa,
    },
    {
      id: "seguranca-maxima",
      nome: "SEGURANÇA MÁXIMA",
      descricao: "Conclua todas as missões disponíveis.",
      categoria: "ELITE",
      icone: "✦",
      atual: totalConcluidas,
      objetivo: totalMissoes,
      desbloqueada:
        totalMissoes > 0 &&
        totalConcluidas === totalMissoes,
    },
  ]

  const desbloqueadas = conquistas.filter(
    (conquista) => conquista.desbloqueada
  ).length

  const percentual = Math.round(
    (desbloqueadas / conquistas.length) * 100
  )

  return (
    <main className="min-h-screen bg-[#080C14] p-5 text-[#E5F3FF] md:p-10">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#26364D] pb-5">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#19C8F5]">
            SECURITY_SMART // RECOMPENSAS
          </p>

          <h1 className="mt-3 text-2xl font-black tracking-widest">
            MINHAS CONQUISTAS
          </h1>

          <p className="mt-2 text-xs text-[#8FA3BC]">
            EVOLUA. APRENDA. CONQUISTE.
          </p>
        </div>

        <button
          onClick={onVoltar}
          className="border border-[#26364D] px-5 py-3 text-xs text-[#A8B8CC] transition hover:border-[#19C8F5] hover:text-[#19C8F5]"
        >
          ← VOLTAR AO PAINEL
        </button>
      </header>

      {erro && (
        <div className="mb-6 border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          ERRO_AO_CARREGAR: {erro}
        </div>
      )}

      {carregando ? (
        <p className="animate-pulse text-xs tracking-widest text-[#19C8F5]">
          CARREGANDO_CONQUISTAS...
        </p>
      ) : (
        <>
          <section className="mb-10 grid gap-4 md:grid-cols-3">
            <article className="border border-[#26364D] bg-[#111D30] p-6">
              <p className="text-[10px] tracking-widest text-[#8FA3BC]">
                CONQUISTAS DESBLOQUEADAS
              </p>

              <p className="mt-4 text-4xl font-black">
                {desbloqueadas}
                <span className="ml-2 text-sm text-[#8FA3BC]">
                  / {conquistas.length}
                </span>
              </p>

              <p className="mt-2 text-xs text-[#19C8F5]">
                COLEÇÃO DE CONQUISTAS
              </p>
            </article>

            <article className="border border-[#26364D] bg-[#111D30] p-6">
              <p className="text-[10px] tracking-widest text-[#8FA3BC]">
                PROGRESSO DA COLEÇÃO
              </p>

              <p className="mt-4 text-4xl font-black">
                {percentual}%
              </p>

              <div className="mt-4 h-2 bg-[#1B2C43]">
                <div
                  className="h-full bg-[#19C8F5] transition-all duration-700"
                  style={{ width: `${percentual}%` }}
                />
              </div>
            </article>

            <article className="border border-[#087EA4] bg-[#0B1524] p-6">
              <p className="text-[10px] tracking-widest text-[#8FA3BC]">
                MISSÕES CONCLUÍDAS
              </p>

              <p className="mt-4 text-4xl font-black">
                {totalConcluidas}
                <span className="ml-2 text-sm text-[#8FA3BC]">
                  / {totalMissoes}
                </span>
              </p>

              <p className="mt-2 text-xs text-[#19C8F5]">
                CONTINUE SUA JORNADA
              </p>
            </article>
          </section>

          <section>
            <p className="mb-2 text-[10px] tracking-widest text-[#19C8F5]">
              // CENTRAL_DE_RECOMPENSAS
            </p>

            <h2 className="mb-5 text-xl font-bold tracking-widest">
              MEDALHAS E OBJETIVOS
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {conquistas.map((conquista) => {
                const progresso =
                  conquista.objetivo > 0
                    ? Math.min(
                        Math.round(
                          (conquista.atual /
                            conquista.objetivo) *
                            100
                        ),
                        100
                      )
                    : 0

                return (
                  <article
                    key={conquista.id}
                    className={`relative border p-6 transition ${
                      conquista.desbloqueada
                        ? "border-[#19C8F5]/50 bg-[#111D30] hover:border-[#19C8F5]"
                        : "border-[#26364D] bg-[#0B1524]"
                    }`}
                  >
                    {conquista.desbloqueada && (
                      <div className="absolute right-0 top-0 bg-[#19C8F5] px-3 py-1 text-[9px] font-bold tracking-widest text-[#080C14]">
                        DESBLOQUEADA
                      </div>
                    )}

                    <div
                      className={`mb-5 flex h-16 w-16 items-center justify-center border text-3xl ${
                        conquista.desbloqueada
                          ? "border-[#19C8F5]/50 bg-[#19C8F5]/10 text-[#19C8F5]"
                          : "border-[#26364D] bg-[#111D30] text-[#526780]"
                      }`}
                    >
                      {conquista.desbloqueada
                        ? conquista.icone
                        : "🔒"}
                    </div>

                    <p className="text-[9px] tracking-[0.25em] text-[#19C8F5]">
                      {conquista.categoria}
                    </p>

                    <h3
                      className={`mt-2 text-lg font-black tracking-wider ${
                        conquista.desbloqueada
                          ? "text-white"
                          : "text-[#526780]"
                      }`}
                    >
                      {conquista.nome}
                    </h3>

                    <p className="mt-3 min-h-[40px] text-xs leading-relaxed text-[#8FA3BC]">
                      {conquista.descricao}
                    </p>

                    <div className="mt-5 flex justify-between text-[10px] tracking-widest text-[#8FA3BC]">
                      <span>PROGRESSO</span>

                      <span>
                        {conquista.atual} / {conquista.objetivo}
                      </span>
                    </div>

                    <div className="mt-2 h-2 bg-[#1B2C43]">
                      <div
                        className={`h-full transition-all duration-700 ${
                          conquista.desbloqueada
                            ? "bg-[#00CFA6]"
                            : "bg-[#19C8F5]"
                        }`}
                        style={{ width: `${progresso}%` }}
                      />
                    </div>

                    <p
                      className={`mt-3 text-[10px] tracking-widest ${
                        conquista.desbloqueada
                          ? "text-[#00CFA6]"
                          : "text-[#526780]"
                      }`}
                    >
                      {conquista.desbloqueada
                        ? "OBJETIVO_COMPLETADO"
                        : conquista.objetivo === 0
                          ? "AGUARDANDO_MISSOES"
                          : "OBJETIVO_EM_ANDAMENTO"}
                    </p>
                  </article>
                )
              })}
            </div>
          </section>
        </>
      )}

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#26364D] pt-5">
        <p className="text-[10px] tracking-widest text-[#526780]">
          SECURITY_SMART // ACHIEVEMENT_SYSTEM
        </p>

        <button
          onClick={onLogout}
          className="border border-[#26364D] px-5 py-3 text-xs text-[#8FA3BC] transition hover:border-red-400 hover:text-red-400"
        >
          SAIR DA CONTA
        </button>
      </footer>
    </main>
  )
}
