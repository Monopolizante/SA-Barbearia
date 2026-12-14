import { type FormEvent, type ReactElement, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

interface Cliente {
  id_cliente: string
  nome_cliente: string
  telefone_cliente: string
  data_criacao: string
  data_nascimento: string
  id_cargo?: string | null
  nome_cargo?: string | null
}

interface Cargo {
  id_cargo: string
  nome_cargo: string
}

function getToken() {
  return localStorage.getItem('barbearia_token')
}

async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken()
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  })

  if (response.status === 204) return undefined as T
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(body.message || 'Erro na requisição')
  return body.data as T
}

function ProtectedRoute({ children, roles }: { children: ReactElement, roles?: string[] }) {
  const token = getToken()
  const cargo = localStorage.getItem('barbearia_cargo')
  if (!token) return <Navigate to="/login" replace />
  if (roles && (!cargo || !roles.includes(cargo))) return <Navigate to="/dashboard" replace />
  return children
}

function Layout({ children }: { children: ReactElement }) {
  const navigate = useNavigate()
  const cargo = localStorage.getItem('barbearia_cargo')

  const logout = () => {
    localStorage.removeItem('barbearia_token')
    localStorage.removeItem('barbearia_cargo')
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <aside>
        <div className="brand">Barbearia</div>
        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          {cargo && cargo !== 'Cliente' && <NavLink to="/clientes">Clientes</NavLink>}
          {cargo === 'Administrador' && <NavLink to="/cargos">Cargos</NavLink>}
        </nav>
        <button className="logout" type="button" onClick={logout}>Sair</button>
      </aside>
      <main>{children}</main>
    </div>
  )
}

function LoginPage() {
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setErro('')
    try {
      const data = await fetch(`${API_URL}/cliente/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome_cliente: nome, senha })
      }).then(async response => {
        const body = await response.json()
        if (!response.ok) throw new Error(body.message || 'Erro ao entrar')
        return body.data
      })
      localStorage.setItem('barbearia_token', data.token)
      localStorage.setItem('barbearia_cargo', data.nome_cargo || '')
      navigate('/dashboard')
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao entrar')
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">Área da barbearia</p>
        <h1>Entrar</h1>
        <label>Nome<input value={nome} onChange={event => setNome(event.target.value)} required /></label>
        <label>Senha<input type="password" inputMode="numeric" maxLength={6} value={senha} onChange={event => setSenha(event.target.value.replace(/\D/g, ''))} required /></label>
        {erro && <p className="form-error">{erro}</p>}
        <button type="submit">Acessar</button>
        <a href="/cadastro">Criar conta</a>
      </form>
    </section>
  )
}

function CadastroPage() {
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [nascimento, setNascimento] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setErro('')
    try {
      await fetch(`${API_URL}/cliente/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome_cliente: nome, telefone_cliente: telefone, data_nascimento: nascimento, senha })
      }).then(async response => {
        const body = await response.json()
        if (!response.ok) throw new Error(body.message || 'Erro ao cadastrar')
      })
      navigate('/login')
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao cadastrar')
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">Novo cliente</p>
        <h1>Cadastrar</h1>
        <label>Nome<input value={nome} onChange={event => setNome(event.target.value)} required /></label>
        <label>Telefone<input inputMode="numeric" value={telefone} onChange={event => setTelefone(event.target.value.replace(/\D/g, ''))} required /></label>
        <label>Data de nascimento<input type="date" value={nascimento} onChange={event => setNascimento(event.target.value)} required /></label>
        <label>Senha de 6 números<input type="password" inputMode="numeric" maxLength={6} value={senha} onChange={event => setSenha(event.target.value.replace(/\D/g, ''))} required /></label>
        {erro && <p className="form-error">{erro}</p>}
        <button type="submit">Cadastrar</button>
        <a href="/login">Já tenho conta</a>
      </form>
    </section>
  )
}

function DashboardPage() {
  const cargo = localStorage.getItem('barbearia_cargo')
  return (
    <section className="page">
      <p className="eyebrow">Painel</p>
      <h1>Bem-vindo</h1>
      <div className="summary-card">
        <span>Cargo atual</span>
        <strong>{cargo || 'Cliente'}</strong>
      </div>
    </section>
  )
}

function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [erro, setErro] = useState('')

  useEffect(() => {
    apiRequest<Cliente[]>('/cliente')
      .then(setClientes)
      .catch(error => setErro(error instanceof Error ? error.message : 'Erro ao listar'))
  }, [])

  const excluir = async (id: string) => {
    if (!window.confirm('Excluir este cliente?')) return
    try {
      await apiRequest(`/cliente/${id}`, { method: 'DELETE' })
      setClientes(items => items.filter(item => item.id_cliente !== id))
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao excluir')
    }
  }

  return (
    <section className="page">
      <p className="eyebrow">Gestão</p>
      <h1>Clientes</h1>
      {erro && <p class="form-error">{erro}</p>}
      <div className="table-wrap">
        <table>
          <thead><tr><th>Nome</th><th>Telefone</th><th>Nascimento</th><th>Cargo</th><th>Ações</th></tr></thead>
          <tbody>{clientes.map(cliente => (
            <tr key={cliente.id_cliente}>
              <td>{cliente.nome_cliente}</td><td>{cliente.telefone_cliente}</td><td>{cliente.data_nascimento}</td><td>{cliente.nome_cargo || '-'}</td>
              <td>{localStorage.getItem('barbearia_cargo') === 'Administrador' && <button type="button" onClick={() => excluir(cliente.id_cliente)}>Excluir</button>}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  )
}

function CargosPage() {
  const [cargos, setCargos] = useState<Cargo[]>([])
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')

  const carregar = async () => {
    try { setCargos(await apiRequest<Cargo[]>('/cargos')) }
    catch (error) { setErro(error instanceof Error ? error.message : 'Erro ao listar') }
  }

  useEffect(() => { void carregar() }, [])

  const criar = async (event: FormEvent) => {
    event.preventEvent = undefined
    event.preventDefault()
    setErro('')
    try {
      await apiRequest<Cargo>('/cargos', { method: 'POST', body: JSON.stringify({ nome_cargo: nome }) })
      setNome('')
      await carregar()
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao criar')
    }
  }

  const excluir = async (id: string) => {
    if (!window.confirm('Excluir este cargo?')) return
    try {
      await apiRequest(`/cargos/${id}`, { method: 'DELETE' })
      await carregar()
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao excluir') }
  }

  return (
    <section className="page">
      <p className="eyebrow">Gestão</p>
      <h1>Cargos</h1>
      <form className="inline-form" onSubmit={criar}>
        <input aria-label="Nome do cargo" value={nome} onChange={event => setNome(event.target.value)} required />
        <button type="submit">Adicionar</button>
      </form>
      {erro && <p className="form-error">{erro}</p>}
      <div className="table-wrap"><table><thead><tr><th>Cargo</th><th>Ações</th></tr></thead>
        <tbody>{cargos.map(cargo => <tr key={cargo.id_cargo}><td>{cargo.nome_cargo}</td><td><button type="button" onClick={() => excluir(cargo.id_cargo)}>Excluir</button></td></tr>)}</tbody>
      </table></div>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<CadastroPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Layout><DashboardPage /></Layout></ProtectedRoute>} />
        <Route path="/clientes" element={<ProtectedRoute roles={['Administrador', 'Recepcionista']}><Layout><ClientesPage /></Layout></ProtectedRoute>} />
        <Route path="/cargos" element={<ProtectedRoute roles={['Administrador']}><Layout><CargosPage /></Layout></ProtectedRoute>} />
        <Route path="*" element={<Navigate to={getToken() ? '/dashboard' : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
