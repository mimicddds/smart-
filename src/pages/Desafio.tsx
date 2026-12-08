
import { useState } from "react"

type Props = {
  onVoltarModulos: () => void
  onVoltarDashboard: () => void
  onAbrirLaboratorio: () => void
}

export default function Desafio({
  onVoltarModulos,
  onVoltarDashboard,
  onAbrirLaboratorio,
}: Props) {
  const [resposta, setResposta] = useState<string | null>(null)
  const [confirmado, setConfirmado] = useState(false)

  const correta = resposta === "B"

  function confirmarResposta() {
    if (!resposta) return
    setConfirmado(true)
  }

  function tentarNovamente() {
    setResposta(null)
    setConfirmado(false)
  }

  return (
    <main className="min-h-screen bg-[#080C14] px-6 py-8 text-[#E5F3FF]">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs tracking-[0.3em] text-[#19C8F5]">
              SECURITY_SMART // TRAINING
            </p>

            <h1 className="text-3xl font-bold tracking-wider">
              DESAFIO <span className="text-[#19C8F5]">01</span>
            </h1>

            <p className="mt-2 text-sm text-[#8FA3BC]">
              MÓDULO: PHISHING
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onVoltarDashboard}
              className="border border-[#26364D] px-5 py-3 text-xs tracking-wider text-[#A8B8CC] transition hover:border-[#19C8F5] hover:text-[#19C8F5]"
            >
              ← VOLTAR AO PAINEL
            </button>

            <button
              onClick={onVoltarModulos}
              className="border border-[#26364D] px-5 py-3 text-xs tracking-wider text-[#A8B8CC] transition hover:border-[#19C8F5] hover:text-[#19C8F5]"
            >
              ← VOLTAR AOS MÓDULOS
            </button>
          </div>
        </header>

        <section className="mb-8 border border-[#26364D] bg-[#0B1524] p-5">
          <div className="mb-3 flex justify-between text-xs tracking-wider">
            <span className="text-[#8FA3BC]">PROGRESSO DA MISSÃO</span>
            <span className="text-[#19C8F5]">01 / 01</span>
          </div>

          <div className="h-2 w-full bg-[#172438]">
            <div className="h-full w-full bg-[#19C8F5]" />
          </div>
        </section>

        <section className="border border-[#26364D] bg-[#0B1524] p-6 md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <span className="border border-[#19C8F5]/40 px-3 py-1 text-xs text-[#19C8F5]">
              SIMULAÇÃO INTERATIVA
            </span>

            <span className="text-xs text-[#8FA3BC]">
              DIFICULDADE: INICIANTE
            </span>
          </div>

          <h2 className="mb-3 text-2xl font-bold">
            ANALISE A MENSAGEM
          </h2>

          <p className="mb-8 text-sm leading-6 text-[#8FA3BC]">
            Você recebeu a mensagem abaixo. Analise o conteúdo e escolha
            a atitude mais segura antes de realizar qualquer ação.
          </p>

          <div className="mb-8 border border-[#26364D] bg-[#080C14]">
            <div className="border-b border-[#26364D] px-5 py-4">
              <p className="text-xs text-[#8FA3BC]">REMETENTE</p>
              <p className="mt-1 break-all text-sm text-[#E5F3FF]">
                suporte-conta@exemplo-suspeito.com
              </p>
            </div>

            <div className="border-b border-[#26364D] px-5 py-4">
              <p className="text-xs text-[#8FA3BC]">ASSUNTO</p>
              <p className="mt-1 text-sm font-semibold text-[#E5F3FF]">
                URGENTE: sua conta será bloqueada!
              </p>
            </div>

            <div className="px-5 py-6">
              <p className="mb-4 text-sm leading-6 text-[#A8B8CC]">
                Prezado usuário,
              </p>

              <p className="mb-4 text-sm leading-6 text-[#A8B8CC]">
                Detectamos um problema na sua conta. Para evitar o bloqueio
                imediato, confirme seus dados clicando no link abaixo.
              </p>

              <div className="mb-5 inline-block border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                CONFIRMAR DADOS AGORA
              </div>

              <p className="text-xs text-[#8FA3BC]">
                Esta mensagem é uma simulação educacional.
              </p>
            </div>
          </div>

          <h3 className="mb-4 text-sm font-semibold tracking-wider">
            QUAL É A AÇÃO MAIS SEGURA?
          </h3>

          <div className="space-y-3">
            {[
              {
                id: "A",
                texto: "Clicar no link para evitar o bloqueio da conta.",
              },
              {
                id: "B",
                texto:
                  "Não clicar. Verificar a mensagem e acessar o serviço por um canal oficial.",
              },
              {
                id: "C",
                texto: "Responder ao e-mail solicitando mais informações.",
              },
            ].map((opcao) => {
              const selecionada = resposta === opcao.id

              return (
                <button
                  key={opcao.id}
                  onClick={() => {
                    if (!confirmado) setResposta(opcao.id)
                  }}
                  disabled={confirmado}
                  className={`flex w-full items-start gap-4 border p-4 text-left transition ${
                    selecionada
                      ? "border-[#19C8F5] bg-[#111D30]"
                      : "border-[#26364D] bg-[#080C14] hover:border-[#19C8F5]/60"
                  } ${confirmado ? "cursor-default" : "cursor-pointer"}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center border text-sm ${
                      selecionada
                        ? "border-[#19C8F5] text-[#19C8F5]"
                        : "border-[#26364D] text-[#8FA3BC]"
                    }`}
                  >
                    {opcao.id}
                  </span>

                  <span className="pt-1 text-sm leading-6 text-[#A8B8CC]">
                    {opcao.texto}
                  </span>
                </button>
              )
            })}
          </div>

          {confirmado && (
            <div
              className={`mt-6 border p-5 ${
                correta
                  ? "border-[#00CFA6]/40 bg-[#00CFA6]/5"
                  : "border-red-500/40 bg-red-500/5"
              }`}
            >
              <h3
                className={`mb-2 font-bold ${
                  correta ? "text-[#00CFA6]" : "text-red-400"
                }`}
              >
                {correta ? "MISSÃO CONCLUÍDA!" : "RESPOSTA INCORRETA"}
              </h3>

              <p className="text-sm leading-6 text-[#A8B8CC]">
                {correta
                  ? "Excelente! Mensagens com urgência, remetentes suspeitos e links para confirmar dados podem indicar phishing. Acesse serviços diretamente pelos canais oficiais."
                  : "A mensagem apresenta sinais de phishing, como urgência, ameaça de bloqueio e solicitação para clicar em um link. O mais seguro é não clicar e verificar pelo canal oficial."}
              </p>

              {correta && (
                <p className="mt-4 text-sm font-bold text-[#19C8F5]">
                  RECOMPENSA: +100 XP
                </p>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {!confirmado ? (
              <button
                onClick={confirmarResposta}
                disabled={!resposta}
                className="bg-[#19C8F5] px-6 py-3 text-sm font-bold tracking-wider text-[#080C14] transition hover:bg-[#7BE3FF] disabled:cursor-not-allowed disabled:opacity-40"
              >
                CONFIRMAR RESPOSTA
              </button>
            ) : (
              <>
                {!correta && (
                  <button
                    onClick={tentarNovamente}
                    className="border border-[#19C8F5] px-6 py-3 text-sm font-bold tracking-wider text-[#19C8F5] transition hover:bg-[#19C8F5]/10"
                  >
                    TENTAR NOVAMENTE
                  </button>
                )}

                {correta && (
                  <button
                    onClick={onAbrirLaboratorio}
                    className="bg-[#19C8F5] px-6 py-3 text-sm font-bold tracking-wider text-[#080C14] transition hover:bg-[#7BE3FF]"
                  >
                    INICIAR LABORATÓRIO LINUX →
                  </button>
                )}

                <button
                  onClick={onVoltarModulos}
                  className="border border-[#26364D] px-6 py-3 text-sm font-bold tracking-wider text-[#A8B8CC] transition hover:border-[#19C8F5] hover:text-[#19C8F5]"
                >
                  VOLTAR AOS MÓDULOS
                </button>
              </>
            )}
          </div>
        </section>

        <footer className="mt-6 text-center text-xs tracking-wider text-[#52647B]">
          SECURITY_SMART // PROTECT INFORMATION // BUILD KNOWLEDGE
        </footer>
      </div>
    </main>
  )
}
