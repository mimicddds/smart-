
import { useState } from "react"
import { supabase } from "../lib/supabase"

type LoginProps = {
  onLogin: () => void
}

type Modo = "cadastro" | "login"

function Login({ onLogin }: LoginProps) {
  const [modo, setModo] = useState<Modo>("cadastro")
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [confirmarSenha, setConfirmarSenha] = useState("")
  const [aceitouTermos, setAceitouTermos] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")

  function trocarModo(novoModo: Modo) {
    setModo(novoModo)
    setErro("")
    setSucesso("")
  }

  async function criarConta() {
    if (nome.trim().length < 2) {
      setErro("Informe seu nome completo.")
      return
    }

    if (senha.length < 8) {
      setErro("A senha deve ter pelo menos 8 caracteres.")
      return
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.")
      return
    }

    if (!aceitouTermos) {
      setErro("Você precisa aceitar os termos para continuar.")
      return
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: senha,
      options: {
        data: {
          full_name: nome.trim(),
        },
      },
    })

    if (error) {
      setErro(error.message)
      return
    }

    if (data.session) {
      onLogin()
      return
    }

    setSucesso(
      "Cadastro iniciado! Confira seu e-mail para confirmar a conta antes de entrar."
    )
  }

  async function entrar() {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: senha,
    })

    if (error) {
      setErro("Não foi possível entrar. Confira seu e-mail e senha.")
      return
    }

    if (data.session) {
      onLogin()
    }
  }

  async function enviarFormulario(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    setErro("")
    setSucesso("")
    setCarregando(true)

    try {
      if (!email.trim()) {
        setErro("Informe seu e-mail.")
        return
      }

      if (!senha) {
        setErro("Informe sua senha.")
        return
      }

      if (modo === "cadastro") {
        await criarConta()
      } else {
        await entrar()
      }
    } catch {
      setErro("Erro de conexão. Tente novamente.")
    } finally {
      setCarregando(false)
    }
  }

  const inputClass =
    "w-full bg-[#080C14] border border-[#26364D] px-4 py-3 text-sm text-[#E5F3FF] placeholder:text-[#52647B] outline-none focus:border-[#19C8F5] transition"

  const labelClass =
    "block text-xs tracking-widest text-[#8FA3BC] mb-2"

  return (
    <main className="min-h-screen bg-[#080C14] text-[#E5F3FF] flex items-center justify-center px-6 py-10">
      <section className="w-full max-w-md">
        <div className="mb-10">
          <p className="text-xs tracking-[0.35em] text-[#19C8F5] mb-3">
            SYSTEM // AUTHENTICATION
          </p>

          <h1 className="text-4xl font-bold tracking-[0.12em]">
            SECURITY<span className="text-[#19C8F5]">_</span>SMART
          </h1>

          <p className="mt-3 text-sm text-[#8FA3BC]">
            TRANSFORMANDO CONHECIMENTO EM SEGURANÇA
          </p>
        </div>

        <form
          onSubmit={enviarFormulario}
          className="border border-[#26364D] bg-[#0B1524] p-6"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold tracking-widest">
              {modo === "cadastro" ? "CRIAR_CONTA" : "ACESSAR_SISTEMA"}
            </h2>

            <span className="text-xs text-[#19C8F5]">
              {modo === "cadastro" ? "[ NEW_USER ]" : "[ AUTH_LOGIN ]"}
            </span>
          </div>

          {modo === "cadastro" && (
            <div className="mb-5">
              <label htmlFor="nome" className={labelClass}>
                NOME_COMPLETO
              </label>

              <input
                id="nome"
                type="text"
                autoComplete="name"
                placeholder="Digite seu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
                maxLength={100}
                className={inputClass}
              />
            </div>
          )}

          <div className="mb-5">
            <label htmlFor="email" className={labelClass}>
              E-MAIL
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputClass}
            />
          </div>

          <div className={modo === "cadastro" ? "mb-5" : "mb-7"}>
            <label htmlFor="senha" className={labelClass}>
              SENHA
            </label>

            <input
              id="senha"
              type="password"
              autoComplete={
                modo === "cadastro" ? "new-password" : "current-password"
              }
              placeholder={
                modo === "cadastro"
                  ? "Mínimo de 8 caracteres"
                  : "Digite sua senha"
              }
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              minLength={modo === "cadastro" ? 8 : undefined}
              required
              className={inputClass}
            />
          </div>

          {modo === "cadastro" && (
            <>
              <div className="mb-7">
                <label htmlFor="confirmarSenha" className={labelClass}>
                  CONFIRMAR_SENHA
                </label>

                <input
                  id="confirmarSenha"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Confirme sua senha"
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
                  required
                  className={inputClass}
                />
              </div>

              <label className="flex items-start gap-3 text-xs text-[#8FA3BC] mb-7 cursor-pointer">
                <input
                  type="checkbox"
                  checked={aceitouTermos}
                  onChange={(e) => setAceitouTermos(e.target.checked)}
                  className="mt-0.5 accent-[#19C8F5]"
                />

                <span>
                  ACEITO OS TERMOS DE USO E A POLÍTICA DE PRIVACIDADE
                </span>
              </label>
            </>
          )}

          {erro && (
            <p
              role="alert"
              className="mb-4 border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300"
            >
              {erro}
            </p>
          )}

          {sucesso && (
            <p
              role="status"
              className="mb-4 border border-[#19C8F5]/40 bg-[#19C8F5]/10 p-3 text-sm text-[#7BE3FF]"
            >
              {sucesso}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="w-full bg-[#19C8F5] text-[#080C14] py-3 font-bold tracking-widest text-sm hover:bg-[#7BE3FF] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {carregando
              ? "PROCESSANDO..."
              : modo === "cadastro"
                ? "> CRIAR_CONTA"
                : "> ENTRAR_NO_SISTEMA"}
          </button>

          <p className="text-center text-xs text-[#8FA3BC] mt-6">
            {modo === "cadastro"
              ? "JÁ POSSUI UMA CONTA?"
              : "AINDA NÃO POSSUI UMA CONTA?"}{" "}

            <button
              type="button"
              onClick={() =>
                trocarModo(modo === "cadastro" ? "login" : "cadastro")
              }
              className="text-[#19C8F5] hover:text-[#7BE3FF] hover:underline"
            >
              {modo === "cadastro" ? "ENTRAR" : "CRIAR_CONTA"}
            </button>
          </p>
        </form>

        <div className="flex justify-between mt-5 text-[10px] tracking-widest text-[#52647B]">
          <span>SECURITY_SMART v0.1</span>
          <span>SYSTEM_ONLINE</span>
        </div>
      </section>
    </main>
  )
}

export default Login
