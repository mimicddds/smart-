
import { useState } from "react"

type Props = {
  onVoltar?: () => void
}

type TerminalLine = {
  text: string
  type: "command" | "output" | "error" | "success"
}

const files: Record<string, string> = {
  "readme.txt": `Bem-vindo ao Security Smart Lab!

Objetivo:
Encontre a informação secreta armazenada neste laboratório.

Dica:
Explore os arquivos usando os comandos disponíveis.
`,
  "secret.txt": "SECURITY_SMART{primeiro_lab_concluido}",
  "users.txt": "student\nadmin\nguest",
}

export default function Laboratorio({ onVoltar }: Props) {
  const [terminalOpen, setTerminalOpen] = useState(true)
  const [filesOpen, setFilesOpen] = useState(false)
  const [challengeOpen, setChallengeOpen] = useState(true)
  const [input, setInput] = useState("")
  const [currentPath, setCurrentPath] = useState("/home/student")
  const [completed, setCompleted] = useState(false)
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: "Security Smart Linux Lab [versão 1.0]", type: "output" },
    { text: "Ambiente educacional simulado. Digite 'help'.", type: "output" },
  ])

  function executeCommand(rawCommand: string) {
    const command = rawCommand.trim()
    if (!command) return

    const parts = command.split(" ")
    const cmd = parts[0].toLowerCase()
    const arg = parts.slice(1).join(" ")

    const add = (text: string, type: TerminalLine["type"] = "output") => {
      setHistory((prev) => [
        ...prev,
        { text, type },
      ])
    }

    add(`${currentPath} $ ${command}`, "command")

    switch (cmd) {
      case "help":
        add("Comandos disponíveis:")
        add("  help       - mostra os comandos")
        add("  ls         - lista arquivos")
        add("  pwd        - mostra o diretório atual")
        add("  whoami     - mostra o usuário atual")
        add("  cd <local> - navega entre diretórios")
        add("  cat <file> - exibe o conteúdo de um arquivo")
        add("  clear      - limpa o terminal")
        break

      case "ls":
        add("Desktop  Documents  Downloads  readme.txt  secret.txt  users.txt")
        break

      case "pwd":
        add(currentPath)
        break

      case "whoami":
        add("student")
        break

      case "cd":
        if (!arg || arg === "~") {
          setCurrentPath("/home/student")
        } else if (arg === "..") {
          setCurrentPath("/home")
        } else if (arg === "Documents" || arg === "Downloads" || arg === "Desktop") {
          setCurrentPath(`/home/student/${arg}`)
        } else {
          add(`Diretório não encontrado: ${arg}`, "error")
        }
        break

      case "cat":
        if (files[arg]) {
          add(files[arg])
        } else {
          add(`Arquivo não encontrado: ${arg}`, "error")
        }
        break

      case "clear":
        setHistory([])
        break
      case "submit":
  if (arg === "SECURITY_SMART{primeiro_lab_concluido}") {
    setCompleted(true)
    add("Desafio concluído! Flag validada.", "success")
  } else {
    add("Flag incorreta. Tente novamente.", "error")
  }
  break
      default:
        add(`Comando não reconhecido: ${cmd}. Digite 'help'.`, "error")
    }
  }

  function submitCommand() {
    executeCommand(input)
    setInput("")
  }
  return (
    <div className="min-h-screen bg-[#080C14] text-[#E5F3FF] font-mono">
      {/* Top bar */}
      <header className="h-11 border-b border-[#26364D] bg-[#0B1524] flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <span className="text-[#19C8F5] font-bold">SS</span>
          <span className="text-sm">Security Smart Lab</span>
          <span className="hidden sm:inline text-xs text-[#8FA3BC]">
            Linux Simulation
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#8FA3BC]">
          <span>● LAB ONLINE</span>
          <span>student</span>
          <button
            onClick={onVoltar}
            className="text-[#19C8F5] hover:text-white"
          >
            Sair do laboratório
          </button>
        </div>
      </header>

      {/* Desktop */}
      <main className="relative min-h-[calc(100vh-44px)] overflow-hidden bg-[radial-gradient(circle_at_top_left,#10233a,#080C14_60%)] p-4 sm:p-6">
        {/* Desktop icons */}
        <div className="flex flex-col gap-5 w-20">
          <button
            onClick={() => setTerminalOpen(true)}
            className="flex flex-col items-center gap-2 rounded-lg p-2 hover:bg-white/5"
          >
            <span className="text-3xl">⌨️</span>
            <span className="text-xs">Terminal</span>
          </button>

          <button
            onClick={() => setFilesOpen(true)}
            className="flex flex-col items-center gap-2 rounded-lg p-2 hover:bg-white/5"
          >
            <span className="text-3xl">📁</span>
            <span className="text-xs">Arquivos</span>
          </button>

          <button
            onClick={() => setChallengeOpen(true)}
            className="flex flex-col items-center gap-2 rounded-lg p-2 hover:bg-white/5"
          >
            <span className="text-3xl">🎯</span>
            <span className="text-xs">Desafio</span>
          </button>
        </div>

        {/* Challenge window */}
        {challengeOpen && (
          <section className="absolute right-4 top-6 z-10 w-[min(360px,calc(100%-32px))] rounded-xl border border-[#26364D] bg-[#0B1524]/95 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#26364D] px-4 py-3">
              <span className="text-sm font-bold text-[#19C8F5]">
                MISSÃO 01 — EXPLORAÇÃO
              </span>
              <button onClick={() => setChallengeOpen(false)}>✕</button>
            </div>

            <div className="space-y-3 p-4 text-sm">
              <div className="rounded-lg bg-[#111D30] p-3">
                <p className="mb-1 text-xs text-[#8FA3BC]">OBJETIVO</p>
                Encontre o conteúdo do arquivo <code>secret.txt</code> e
                envie a flag correta.
              </div>

              <p className="text-xs text-[#8FA3BC]">
                Dica: use <code>ls</code> para listar os arquivos e
                <code> cat</code> para ler um arquivo.
              </p>

              {completed ? (
                <div className="rounded-lg border border-[#19C8F5] p-3 text-[#19C8F5]">
                  ✓ Desafio concluído!
                </div>
              ) : (
                <div className="text-xs text-[#8FA3BC]">
                  Status: <span className="text-yellow-400">Em andamento</span>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Terminal */}
        {terminalOpen && (
          <section className="absolute bottom-6 left-6 right-6 top-36 flex flex-col overflow-hidden rounded-xl border border-[#26364D] bg-[#050910]/95 shadow-2xl md:left-32 md:right-[390px] md:top-24">
            <div className="flex h-10 items-center justify-between border-b border-[#26364D] bg-[#111D30] px-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-3 text-xs text-[#8FA3BC]">
                  student@security-smart: terminal
                </span>
              </div>
              <button
                onClick={() => setTerminalOpen(false)}
                className="text-sm text-[#8FA3BC] hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 text-sm">
              {history.map((line, index) => (
                <pre
                  key={index}
                  className={`whitespace-pre-wrap break-words ${
                    line.type === "command"
                      ? "text-[#19C8F5]"
                      : line.type === "error"
                      ? "text-red-400"
                      : line.type === "success"
                      ? "text-green-400"
                      : "text-[#C6D5E5]"
                  }`}
                >
                  {line.text}
                </pre>
              ))}

              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  submitCommand()
                }}
                className="mt-2 flex items-center gap-2"
              >
                <span className="shrink-0 text-[#19C8F5]">
                  student@ss:{currentPath}$
                </span>
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent text-white outline-none"
                  autoFocus
                  spellCheck={false}
                  autoComplete="off"
                />
              </form>
            </div>
          </section>
        )}

        {/* File manager */}
        {filesOpen && (
          <section className="absolute bottom-8 left-8 z-20 w-[min(320px,calc(100%-32px))] rounded-xl border border-[#26364D] bg-[#0B1524] shadow-xl">
            <div className="flex justify-between border-b border-[#26364D] p-3">
              <span className="text-sm text-[#19C8F5]">Gerenciador de arquivos</span>
              <button onClick={() => setFilesOpen(false)}>✕</button>
            </div>
            <div className="space-y-2 p-4 text-sm">
              {Object.keys(files).map((file) => (
                <button
                  key={file}
                  onClick={() => {
                    setTerminalOpen(true)
                    executeCommand(`cat ${file}`)
                    setFilesOpen(false)
                  }}
                  className="block w-full rounded p-2 text-left hover:bg-[#111D30]"
                >
                  📄 {file}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Bottom dock */}
        <footer className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-[#26364D] bg-[#0B1524]/90 p-2">
          <button onClick={() => setTerminalOpen(true)} className="rounded p-2 hover:bg-[#111D30]">
            ⌨️
          </button>
          <button onClick={() => setFilesOpen(true)} className="rounded p-2 hover:bg-[#111D30]">
            📁
          </button>
          <button onClick={() => setChallengeOpen(true)} className="rounded p-2 hover:bg-[#111D30]">
            🎯
          </button>
        </footer>
      </main>
    </div>
  )
}
