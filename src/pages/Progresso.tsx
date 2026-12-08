
import { useEffect, useState } from "react"
import { supabase } from "../lib/supabase"

type Perfil = {
  xp: number
  level: number
}

type Missao = {
  id: string
  title: string
  category: string
}

type Tentativa = {
  mission_id: string
  completed: boolean
}

const categorias = [
  { id: "phishing", nome: "PHISHING" },
  { id: "senhas", nome: "SENHAS" },
  { id: "engenharia_social", nome: "ENGENHARIA SOCIAL" },
]

type Props = {
  onVoltar: () => void
  onLogout: () => void
}

export default function Progresso({ onVoltar, onLogout }: Props) {
  const [perfil, setPerfil] = useState<Perfil | null>(null)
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
            .select("id, title, category")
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
      } catch (e) {
        if (ativo) {
          setErro(
            e instanceof Error
              ? e.message
              : "Erro ao carregar progresso."
          )
        }
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    void carregar()

    return () => {
      ativo = false
    }
  }, [])

  const xp = perfil?.xp ?? 0
  const nivel = perfil?.level ?? 1
  const xpNivel = xp % 1000
  const percentualXP = (xpNivel / 1000) * 100
  const xpRestante = 1000 - xpNivel

  const concluidas = new Set(
    tentativas
      .filter((tentativa) => tentativa.completed)
      .map((tentativa) => tentativa.mission_id)
  )

  const total = missoes.length
  const feitas = missoes.filter((missao) =>
    concluidas.has(missao.id)
  ).length

  const percentual =
    total > 0 ? Math.round((feitas / total) * 100) : 0

  const pendentes = total - feitas

  return (
    <main className="min-h-screen bg-[#080C14] p-5 text-[#E5F3FF] md:p-10">
      {/* CABEÇALHO */}
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#26364D] pb-5">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#19C8F5]">
            SECURITY_SMART // ESTUDANTE
          </p>

          <h1 className="mt-3 text-2xl font-black tracking-widest">
            MEU PROGRESSO
          </h1>
        </div>

        <button
          onClick={onVoltar}
          className="border border-[#26364D] px-5 py-3 text-xs text-[#A8B8CC] transition hover:border-[#19C8F5] hover:text-[#19C8F5]"
        >
          ← VOLTAR AO PAINEL
        </button>
      </header>

      {/* ERRO */}
      {erro && (
        <div className="mb-6 border border-red-500/30 bg-red-500/10 p-4">
          <p className="text-xs tracking-widest text-red-400">
            ERRO_AO_CARREGAR_DADOS
          </p>

          <p className="mt-2 text-sm text-red-300">
            {erro}
          </p>
        </div>
      )}

      {carregando ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <p className="animate-pulse text-xs tracking-[0.3em] text-[#19C8F5]">
            CARREGANDO_PROGRESSO...
          </p>
        </div>
      ) : (
        <>
          {/* RESUMO GERAL */}
          <section className="grid gap-4 md:grid-cols-3">
            {/* NÍVEL */}
            <article className="border border-[#26364D] bg-[#111D30] p-6 transition hover:border-[#19C8F5]/50">
              <p className="text-[10px] tracking-widest text-[#8FA3BC]">
                NÍVEL ATUAL
              </p>

              <p className="mt-4 text-4xl font-black text-white">
                {nivel}
              </p>

              <p className="mt-2 text-xs text-[#19C8F5]">
                ESTUDANTE EM EVOLUÇÃO
              </p>
            </article>

            {/* XP */}
            <article className="border border-[#26364D] bg-[#111D30] p-6 transition hover:border-[#19C8F5]/50">
              <p className="text-[10px] tracking-widest text-[#8FA3BC]">
                EXPERIÊNCIA TOTAL
              </p>

              <p className="mt-4 text-4xl font-black text-white">
                {xp}
                <span className="ml-2 text-sm text-[#19C8F5]">
                  XP
                </span>
              </p>

              <div className="mt-4 h-2 overflow-hidden bg-[#1B2C43]">
                <div
                  className="h-full bg-[#19C8F5] transition-all duration-700"
                  style={{ width: `${percentualXP}%` }}
                />
              </div>

              <div className="mt-2 flex justify-between text-xs text-[#8FA3BC]">
                <span>{xpNivel} / 1000 XP</span>
                <span>{percentualXP.toFixed(0)}%</span>
              </div>

              <p className="mt-2 text-xs text-[#8FA3BC]">
                {xpRestante} XP para o próximo nível
              </p>
            </article>

            {/* MISSÕES */}
            <article className="border border-[#087EA4] bg-[#0B1524] p-6 transition hover:border-[#19C8F5]">
              <p className="text-[10px] tracking-widest text-[#8FA3BC]">
                MISSÕES CONCLUÍDAS
              </p>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-3xl font-black text-white">
                  {feitas}
                  <span className="ml-2 text-sm text-[#8FA3BC]">
                    DE {total}
                  </span>
                </p>

                <p className="text-2xl font-black text-[#19C8F5]">
                  {percentual}%
                </p>
              </div>

              <div className="mt-4 h-2 overflow-hidden bg-[#1B2C43]">
                <div
                  className="h-full bg-[#19C8F5] transition-all duration-700"
                  style={{ width: `${percentual}%` }}
                />
              </div>

              <p className="mt-2 text-xs text-[#8FA3BC]">
                {pendentes} missões restantes
              </p>
            </article>
          </section>

          {/* PROGRESSO POR MÓDULO */}
          <section className="mt-10">
            <p className="mb-2 text-[10px] tracking-widest text-[#19C8F5]">
              // DESEMPENHO_POR_AREA
            </p>

            <h2 className="mb-5 text-xl font-bold tracking-widest text-white">
              PROGRESSO DOS MÓDULOS
            </h2>

            <div className="grid gap-4 md:grid-cols-3">
              {categorias.map((categoria) => {
                const lista = missoes.filter(
                  (missao) => missao.category === categoria.id
                )

                const concluidasModulo = lista.filter(
                  (missao) => concluidas.has(missao.id)
                ).length

                const porcentagem = lista.length
                  ? Math.round(
                      (concluidasModulo / lista.length) * 100
                    )
                  : 0

                return (
                  <article
                    key={categoria.id}
                    className="border border-[#26364D] bg-[#111D30] p-5 transition hover:border-[#19C8F5]/50"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-bold tracking-widest text-white">
                        {categoria.nome}
                      </h3>

                      {porcentagem === 100 && lista.length > 0 && (
                        <span className="text-[10px] text-[#00CFA6]">
                          COMPLETO
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex justify-between text-xs text-[#8FA3BC]">
                      <span>
                        {concluidasModulo} DE {lista.length} MISSÕES
                      </span>

                      <span className="text-[#19C8F5]">
                        {porcentagem}%
                      </span>
                    </div>

                    <div className="mt-2 h-2 overflow-hidden bg-[#1B2C43]">
                      <div
                        className="h-full bg-[#19C8F5] transition-all duration-700"
                        style={{ width: `${porcentagem}%` }}
                      />
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          {/* ATIVIDADES */}
          <section className="mt-10">
            <div className="mb-5">
              <p className="mb-2 text-[10px] tracking-widest text-[#19C8F5]">
                // REGISTRO_DE_ATIVIDADES
              </p>

              <h2 className="text-xl font-bold tracking-widest text-white">
                ATIVIDADES
              </h2>

              <p className="mt-2 text-xs text-[#8FA3BC]">
                VISUALIZAÇÃO DO STATUS DAS MISSÕES DISPONÍVEIS
              </p>
            </div>

            <div className="border border-[#26364D] bg-[#0B1524]">
              {missoes.length === 0 ? (
                <div className="p-6 text-center">
                  <p className="text-xs text-[#8FA3BC]">
                    NENHUMA_MISSÃO_DISPONÍVEL
                  </p>
                </div>
              ) : (
                missoes.map((missao, index) => {
                  const concluida = concluidas.has(missao.id)

                  const nomeCategoria =
                    categorias.find(
                      (categoria) =>
                        categoria.id === missao.category
                    )?.nome ?? missao.category.toUpperCase()

                  return (
                    <div
                      key={missao.id}
                      className={`flex flex-wrap items-center justify-between gap-4 p-5 ${
                        index !== missoes.length - 1
                          ? "border-b border-[#26364D]"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-10 w-10 items-center justify-center border text-sm ${
                            concluida
                              ? "border-[#00CFA6]/40 bg-[#00CFA6]/10 text-[#00CFA6]"
                              : "border-[#26364D] bg-[#111D30] text-[#8FA3BC]"
                          }`}
                        >
                          {concluida ? "✓" : String(index + 1).padStart(2, "0")}
                        </div>

                        <div>
                          <h3 className="text-sm font-bold tracking-wide text-white">
                            {missao.title}
                          </h3>

                          <p className="mt-1 text-[10px] tracking-widest text-[#8FA3BC]">
                            {nomeCategoria}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`border px-3 py-2 text-[10px] tracking-widest ${
                          concluida
                            ? "border-[#00CFA6]/30 bg-[#00CFA6]/10 text-[#00CFA6]"
                            : "border-[#26364D] text-[#8FA3BC]"
                        }`}
                      >
                        {concluida
                          ? "MISSÃO CONCLUÍDA"
                          : "PENDENTE"}
                      </span>
                    </div>
                  )
                })
              )}
            </div>
          </section>
        </>
      )}

      {/* RODAPÉ */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#26364D] pt-5">
        <p className="text-[10px] tracking-widest text-[#526780]">
          SECURITY_SMART // PROGRESS_TRACKER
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
