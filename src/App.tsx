
import { useEffect, useState } from "react"
import type { Session } from "@supabase/supabase-js"
import { supabase } from "./lib/supabase"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Modulos from "./pages/Modulos"
import Desafio from "./pages/Desafio"
import Laboratorio from "./pages/Laboratorio"
import Progresso from "./pages/Progresso"
import Conquistas from "./pages/Conquistas"

export type Pagina =
  | "login"
  | "dashboard"
  | "modulos"
  | "desafio"
  | "laboratorio"
  | "progresso"
  | "conquistas"
  | "configuracoes"

function App() {
  const [pagina, setPagina] = useState<Pagina>("login")
  const [sessao, setSessao] = useState<Session | null>(null)
  const [verificandoSessao, setVerificandoSessao] = useState(true)
  const [saindo, setSaindo] = useState(false)
  const [erroLogout, setErroLogout] = useState("")

  useEffect(() => {
    let montado = true

    async function verificarSessao() {
      try {
        const { data, error } = await supabase.auth.getSession()

        if (!montado) return

        if (error) {
          console.error("Erro ao verificar sessão:", error.message)
        }

        setSessao(data.session)
        setPagina(data.session ? "dashboard" : "login")
      } catch (erro) {
        if (montado) {
          console.error("Erro ao carregar sessão:", erro)
          setSessao(null)
          setPagina("login")
        }
      } finally {
        if (montado) {
          setVerificandoSessao(false)
        }
      }
    }

    void verificarSessao()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((evento, novaSessao) => {
      if (!montado) return

      setSessao(novaSessao)

      if (evento === "SIGNED_OUT" || !novaSessao) {
        setPagina("login")
        setErroLogout("")
      } else if (
        evento === "SIGNED_IN" ||
        evento === "TOKEN_REFRESHED"
      ) {
        setPagina((atual) =>
          atual === "login" ? "dashboard" : atual
        )
      }

      setVerificandoSessao(false)
    })

    return () => {
      montado = false
      subscription.unsubscribe()
    }
  }, [])

  function navegar(destino: Pagina) {
    if (!sessao && destino !== "login") {
      setPagina("login")
      return
    }

    setPagina(destino)
  }

  async function sair() {
    if (saindo) return

    setSaindo(true)
    setErroLogout("")

    try {
      const { error } = await supabase.auth.signOut()

      if (error) {
        console.error("Erro ao sair:", error.message)
        setErroLogout(`Não foi possível sair: ${error.message}`)
        return
      }

      setSessao(null)
      setPagina("login")
    } catch (erro) {
      console.error("Erro inesperado ao sair:", erro)
      setErroLogout(
        "Erro inesperado ao sair. Verifique sua conexão e tente novamente."
      )
    } finally {
      setSaindo(false)
    }
  }

  if (verificandoSessao) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080C14] text-[#19C8F5]">
        <p className="text-xs tracking-[0.3em]">
          VERIFICANDO_SESSAO...
        </p>
      </main>
    )
  }

  if (!sessao || pagina === "login") {
    return <Login onLogin={() => navegar("dashboard")} />
  }

  if (pagina === "modulos") {
    return (
      <Modulos
        onVoltar={() => navegar("dashboard")}
        onAbrirDesafio={() => navegar("desafio")}
      />
    )
  }

 if (pagina === "desafio") {
  return (
    <Desafio
      onVoltarModulos={() => navegar("modulos")}
      onVoltarDashboard={() => navegar("dashboard")}
      onAbrirLaboratorio={() => navegar("laboratorio")}
    />
  )
}

  if (pagina === "laboratorio") {
    return (
      <Laboratorio
        onVoltar={() => navegar("dashboard")}
      />
    )
  }

  if (pagina === "progresso") {
    return (
      <Progresso
        onVoltar={() => navegar("dashboard")}
        onLogout={sair}
      />
    )
  }

  if (pagina === "conquistas") {
    return (
      <Conquistas
        onVoltar={() => navegar("dashboard")}
        onLogout={sair}
      />
    )
  }

  if (pagina === "dashboard") {
    const nomeEstudante =
      sessao.user.user_metadata?.full_name?.trim() ||
      "ESTUDANTE"

    return (
      <Dashboard
        onNavigate={navegar}
        onLogout={sair}
        saindo={saindo}
        erroLogout={erroLogout}
        nomeEstudante={nomeEstudante}
      />
    )
  }

  return (
    <main className="min-h-screen bg-[#080C14] p-8 text-[#A8B8CC]">
      <h1 className="text-xl font-bold tracking-widest text-[#19C8F5]">
        SECURITY_SMART
      </h1>

      <h2 className="mt-8 text-2xl font-bold text-white">
        CONFIGURACOES_DO_SISTEMA
      </h2>

      <p className="mt-3 text-sm text-[#8FA3BC]">
        CONFIGURACOES_EM_DESENVOLVIMENTO
      </p>

      <button
        onClick={() => navegar("dashboard")}
        className="mt-8 border border-[#26364D] px-5 py-3 text-xs transition hover:border-[#19C8F5] hover:text-[#19C8F5]"
      >
        &lt; VOLTAR_AO_PAINEL
      </button>

      <button
        onClick={() => void sair()}
        disabled={saindo}
        className="ml-3 mt-8 border border-[#26364D] px-5 py-3 text-xs transition hover:border-red-400 hover:text-red-400 disabled:opacity-50"
      >
        {saindo ? "ENCERRANDO..." : "SAIR_DA_CONTA"}
      </button>

      {erroLogout && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {erroLogout}
        </p>
      )}
    </main>
  )
}

export default App
