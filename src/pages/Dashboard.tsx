
import { useEffect, useState } from "react"
import type { Pagina } from "../App"
import { supabase } from "../lib/supabase"

type DashboardProps = {
  onNavigate: (pagina: Pagina) => void
  onLogout: () => void
  saindo: boolean
  erroLogout: string
  nomeEstudante: string
}

type Perfil = {
  xp: number
  level: number
}

type Missao = {
  id: string
  title: string
  description: string | null
  category: string
  xp_reward: number
}

type Tentativa = {
  mission_id: string
  completed: boolean
}

const categorias = [
  {
    categoria: "phishing",
    nome: "PHISHING",
    descricao: "Identificação de mensagens suspeitas",
  },
  {
    categoria: "senhas",
    nome: "SENHAS",
    descricao: "Autenticação e proteção de contas",
  },
  {
    categoria: "engenharia_social",
    nome: "ENGENHARIA SOCIAL",
    descricao: "Reconhecimento de manipulação",
  },
]

function Dashboard({
  onNavigate,
  onLogout,
  saindo,
  erroLogout,
  nomeEstudante,
}: DashboardProps) {
  const [menuAtivo, setMenuAtivo] = useState<Pagina>("dashboard")
  const [perfil, setPerfil] = useState<Perfil | null>(null)
  const [missoes, setMissoes] = useState<Missao[]>([])
  const [tentativas, setTentativas] = useState<Tentativa[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erroDados, setErroDados] = useState("")

  useEffect(() => {
    let ativo = true

    async function carregarDashboard() {
      setCarregando(true)
      setErroDados("")

      try {
        const {
          data: { user },
          error: erroUsuario,
        } = await supabase.auth.getUser()

        if (erroUsuario) throw erroUsuario

        if (!user) {
          throw new Error("Sua sessão expirou. Entre novamente.")
        }

        const [
          { data: dadosPerfil, error: erroPerfil },
          { data: dadosMissoes, error: erroMissoes },
          { data: dadosTentativas, error: erroTentativas },
        ] = await Promise.all([
          supabase
            .from("profiles")
            .select("xp, level")
            .eq("id", user.id)
            .single(),

          supabase
            .from("missions")
            .select("id, title, description, category, xp_reward")
            .eq("is_active", true),

          supabase
            .from("mission_attempts")
            .select("mission_id, completed")
            .eq("student_id", user.id),
        ])

        if (erroPerfil) throw erroPerfil
        if (erroMissoes) throw erroMissoes
        if (erroTentativas) throw erroTentativas

        if (ativo) {
          setPerfil(dadosPerfil as Perfil)
          setMissoes((dadosMissoes ?? []) as Missao[])
          setTentativas((dadosTentativas ?? []) as Tentativa[])
        }
      } catch (erro) {
        console.error("Erro ao carregar Dashboard:", erro)

        if (ativo) {
          setErroDados(
            erro instanceof Error
              ? erro.message
              : "Não foi possível carregar os dados do painel."
          )
        }
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    carregarDashboard()

    return () => {
      ativo = false
    }
  }, [])

  const xp = perfil?.xp ?? 0
  const nivel = perfil?.level ?? 1

  // Mantemos a progressão de níveis configurável para o futuro.
  const xpPorNivel = 1000
  const xpNoNivel = xp % xpPorNivel
  const percentualXP = (xpNoNivel / xpPorNivel) * 100
  const xpRestante = xpPorNivel - xpNoNivel

  const missoesConcluidas = new Set(
    tentativas
      .filter((tentativa) => tentativa.completed)
      .map((tentativa) => tentativa.mission_id)
  )

  const totalConcluidas = missoesConcluidas.size
  const totalMissoes = missoes.length

  const modulos = categorias.map((categoria) => {
    const missoesDaCategoria = missoes.filter(
      (missao) => missao.category === categoria.categoria
    )

    const concluidasDaCategoria = missoesDaCategoria.filter((missao) =>
      missoesConcluidas.has(missao.id)
    ).length

    const total = missoesDaCategoria.length

    const progresso =
      total > 0 ? Math.round((concluidasDaCategoria / total) * 100) : 0

    return {
      ...categoria,
      total,
      concluidas: concluidasDaCategoria,
      progresso,
      status:
        total === 0
          ? "SEM MISSÕES"
          : progresso === 100
            ? "CONCLUÍDO"
            : concluidasDaCategoria > 0
              ? "EM ANDAMENTO"
              : "NÃO INICIADO",
    }
  })

  const missaoRecomendada = missoes.find(
    (missao) =>
      missao.title === "DETECTE O PHISHING" &&
      !missoesConcluidas.has(missao.id)
  )

  const itensMenu: {
    titulo: string
    destino: Pagina
    icone: string
  }[] = [
    { titulo: "INÍCIO", destino: "dashboard", icone: "⌂" },
    { titulo: "MÓDULOS", destino: "modulos", icone: "?" },
    { titulo: "DESAFIOS", destino: "desafio", icone: "⚡" },
    { titulo: "PROGRESSO", destino: "progresso", icone: "◷" },
    { titulo: "CONQUISTAS", destino: "conquistas", icone: "◇" },
    { titulo: "CONFIGURAÇÕES", destino: "configuracoes", icone: "⚙" },
  ]

  function navegar(destino: Pagina) {
    setMenuAtivo(destino)
    onNavigate(destino)
  }

  return (
    <div className="min-h-screen bg-[#080C14] text-[#E5F3FF]">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-[#26364D] bg-[#111D30] p-6 md:flex md:flex-col">
          <div className="mb-12">
            <h1 className="text-xl font-black tracking-[0.2em]">
              SECURITY<span className="text-[#19C8F5]">_</span>SMART
            </h1>
            <p className="mt-2 text-[9px] tracking-[0.25em] text-[#8FA3BC]">
              SECURITY AWARENESS PLATFORM
            </p>
          </div>

          <p className="mb-4 text-[9px] tracking-[0.3em] text-[#8FA3BC]">
            MENU PRINCIPAL
          </p>

          <nav className="space-y-2">
            {itensMenu.map((item) => (
              <button
                key={item.destino}
                type="button"
                onClick={() => navegar(item.destino)}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-[10px] tracking-[0.15em] transition ${
                  menuAtivo === item.destino
                    ? "border-[#19C8F5]/40 bg-[#111D30]/10 text-[#19C8F5]"
                    : "border-transparent text-[#8FA3BC] hover:border-[#26364D] hover:text-[#E5F3FF]"
                }`}
              >
                <span className="text-base">{item.icone}</span>
                {item.titulo}
              </button>
            ))}
          </nav>

          <div className="mt-auto border-t border-[#26364D] pt-5">
            <p className="text-[9px] tracking-widest text-[#8FA3BC]">
              STATUS DO SISTEMA
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  erroDados ? "bg-red-400" : "bg-emerald-400"
                }`}
              />
              <span className="text-[10px] tracking-widest text-[#A8B8CC]">
                {erroDados ? "VERIFICAR CONEXÃO" : "SISTEMA OPERACIONAL"}
              </span>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#26364D] px-5 py-5 md:px-10">
            <div>
              <p className="text-[9px] tracking-[0.3em] text-[#8FA3BC]">
                TERMINAL / PAINEL DO ESTUDANTE
              </p>
              <p className="mt-2 text-xs text-[#A8B8CC]">
                OPERADOR:{" "}
                <span className="font-bold text-[#19C8F5]">
                  {(nomeEstudante || "ESTUDANTE").toUpperCase()}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={onLogout}
              disabled={saindo}
              className="border border-[#26364D] px-4 py-2 text-[10px] tracking-widest text-[#A8B8CC] transition hover:border-red-400 hover:text-red-400 disabled:cursor-wait disabled:opacity-50"
            >
              {saindo ? "SAINDO..." : "SAIR DA CONTA"}
            </button>
          </header>

          <div className="p-5 md:p-10">
            {erroLogout && (
              <div
                role="alert"
                className="mb-6 border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
              >
                {erroLogout}
              </div>
            )}

            {erroDados && (
              <div
                role="alert"
                className="mb-6 border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
              >
                {erroDados}
              </div>
            )}

            {carregando && (
              <p className="mb-6 text-xs tracking-widest text-[#19C8F5]">
                CARREGANDO DADOS DO ESTUDANTE...
              </p>
            )}

            <section className="mb-10">
              <p className="mb-3 text-[10px] tracking-[0.3em] text-[#19C8F5]">
                // ACESSO AUTORIZADO
              </p>

              <h2 className="text-3xl font-black tracking-tight md:text-5xl">
                PAINEL DE CONTROLE
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#8FA3BC]">
                Continue sua jornada de aprendizado em segurança digital.
                Complete módulos, resolva desafios e desenvolva suas
                habilidades.
              </p>
            </section>

            <section className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="border border-[#26364D] bg-[#111D30] p-5">
                <p className="text-[9px] tracking-[0.25em] text-[#8FA3BC]">
                  NÍVEL ATUAL
                </p>
                <p className="mt-4 text-3xl font-black">
                  {carregando ? "--" : String(nivel).padStart(2, "0")}
                  <span className="ml-2 text-xs font-normal text-[#19C8F5]">
                    OPERADOR
                  </span>
                </p>
                <p className="mt-3 text-xs text-[#8FA3BC]">
                  Continue completando atividades para evoluir.
                </p>
              </div>

              <div className="border border-[#26364D] bg-[#111D30] p-5">
                <p className="text-[9px] tracking-[0.25em] text-[#8FA3BC]">
                  EXPERIÊNCIA TOTAL
                </p>
                <p className="mt-4 text-3xl font-black">
                  {carregando ? "--" : xp.toLocaleString("pt-BR")}
                  <span className="ml-2 text-sm font-normal text-[#8FA3BC]">
                    XP
                  </span>
                </p>
                <div className="mt-4 h-1.5 w-full bg-[#1B2C43]">
                  <div
                    className="h-full bg-[#19C8F5] transition-all"
                    style={{
                      width: `${carregando ? 0 : percentualXP}%`,
                    }}
                  />
                </div>
                <p className="mt-2 text-[10px] text-[#8FA3BC]">
                  {carregando
                    ? "Calculando progresso..."
                    : `${xpRestante} XP para completar a faixa de 1000 XP`}
                </p>
              </div>

              <div className="border border-[#087EA4]/70 bg-gradient-to-br from-[#102238] to-[#0B1524] p-5 sm:col-span-2 xl:col-span-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[9px] tracking-[0.25em] text-[#A8B8CC]">
                    MISSÕES CONCLUÍDAS
                  </p>
                  {!carregando && totalMissoes > 0 && totalConcluidas >= totalMissoes && (
                    <span className="border border-[#00D6A0]/40 bg-[#00D6A0]/10 px-2 py-1 text-[9px] font-bold tracking-wider text-[#00D6A0]">
                      ✓ COMPLETO
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-3xl font-black text-[#E5F3FF]">
                      {carregando ? "--" : totalConcluidas}
                      <span className="ml-2 text-sm font-normal text-[#A8B8CC]">
                        DE {carregando ? "--" : totalMissoes}
                      </span>
                    </p>
                    <p className="mt-2 text-xs text-[#A8B8CC]">
                      {carregando
                        ? "Carregando progresso..."
                        : totalMissoes === 0
                          ? "Nenhuma missão ativa disponível."
                          : totalConcluidas >= totalMissoes
                            ? "Todas as missões foram concluídas."
                            : "Continue para completar suas missões."}
                    </p>
                  </div>
                  <p className="text-2xl font-black text-[#19C8F5]">
                    {carregando || totalMissoes === 0
                      ? "--"
                      : `${Math.min(100, Math.round((totalConcluidas / totalMissoes) * 100))}%`}
                  </p>
                </div>

                <div
                  className="mt-5 h-2 w-full overflow-hidden bg-[#1B2C43]"
                  role="progressbar"
                  aria-label="Progresso das missões"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={
                    carregando || totalMissoes === 0
                      ? 0
                      : Math.min(100, Math.round((totalConcluidas / totalMissoes) * 100))
                  }
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#19C8F5] to-[#00D6A0] transition-all duration-500"
                    style={{
                      width: `${carregando || totalMissoes === 0
                        ? 0
                        : Math.min(100, Math.round((totalConcluidas / totalMissoes) * 100))}%`,
                    }}
                  />
                </div>

                {!carregando && totalMissoes > 0 && totalConcluidas >= totalMissoes && (
                  <p className="mt-4 flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#00D6A0]">
                    <span>✓</span>
                    TODAS AS MISSÕES CONCLUÍDAS
                  </p>
                )}
              </div>
            </section>

            <section className="mb-10">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="mb-2 text-[9px] tracking-[0.3em] text-[#8FA3BC]">
                    // SUA EVOLUÇÃO
                  </p>
                  <h3 className="text-xl font-bold tracking-widest">
                    MÓDULOS DE APRENDIZADO
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => navegar("modulos")}
                  className="text-[10px] tracking-widest text-[#19C8F5] transition hover:text-[#E5F3FF]"
                >
                  VER TODOS →
                </button>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                {modulos.map((modulo) => (
                  <article
                    key={modulo.categoria}
                    className="border border-[#26364D] bg-[#111D30] p-5 transition hover:border-[#19C8F5]/40"
                  >
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <h4 className="text-sm font-bold tracking-widest">
                        {modulo.nome}
                      </h4>
                      <span className="text-[8px] tracking-wider text-[#19C8F5]">
                        {modulo.status}
                      </span>
                    </div>

                    <p className="min-h-10 text-xs leading-5 text-[#8FA3BC]">
                      {modulo.descricao}
                    </p>

                    <div className="mt-5 flex justify-between text-[10px] text-[#8FA3BC]">
                      <span>
                        {modulo.concluidas}/{modulo.total} MISSÕES
                      </span>
                      <span>{modulo.progresso}%</span>
                    </div>

                    <div className="mt-2 h-1 w-full bg-[#1B2C43]">
                      <div
                        className="h-full bg-[#19C8F5] transition-all"
                        style={{ width: `${modulo.progresso}%` }}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="border border-[#19C8F5]/20 bg-gradient-to-r from-cyan-400/[0.08] to-transparent p-6 md:p-8">
              <p className="mb-3 text-[9px] tracking-[0.3em] text-[#19C8F5]">
                // MISSÃO RECOMENDADA
              </p>

              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <h3 className="text-xl font-black tracking-widest">
                    {missaoRecomendada?.title ?? "DETECTE O PHISHING"}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-[#A8B8CC]">
                    {missaoRecomendada?.description ??
                      "Analise uma mensagem simulada, identifique sinais suspeitos e escolha a resposta mais segura."}
                  </p>
                  <p className="mt-4 text-[10px] tracking-widest text-[#19C8F5]">
                    {missaoRecomendada
                      ? `RECOMPENSA: +${missaoRecomendada.xp_reward} XP`
                      : "MISSÃO JÁ CONCLUÍDA"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navegar("desafio")}
                  className="shrink-0 border border-[#19C8F5] bg-[#111D30] px-6 py-4 text-[10px] font-bold tracking-[0.2em] text-white transition hover:bg-transparent hover:text-[#19C8F5]"
                >
                  {missaoRecomendada
                    ? "INICIAR DESAFIO →"
                    : "REVISAR DESAFIO →"}
                </button>
              </div>
            </section>

            <nav className="mt-8 grid grid-cols-2 gap-2 md:hidden">
              {itensMenu.map((item) => (
                <button
                  key={item.destino}
                  type="button"
                  onClick={() => navegar(item.destino)}
                  className="border border-[#26364D] bg-[#111D30] px-3 py-3 text-[9px] tracking-widest text-[#A8B8CC] transition hover:border-[#19C8F5]/40 hover:text-[#19C8F5]"
                >
                  {item.icone} {item.titulo}
                </button>
              ))}
            </nav>

            <footer className="mt-12 border-t border-[#26364D] pt-5">
              <p className="text-center text-[9px] tracking-[0.2em] text-[#7186A3]">
                SECURITY_SMART // PROTECT INFORMATION // BUILD KNOWLEDGE
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard