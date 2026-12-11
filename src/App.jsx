
import { useState, useEffect } from 'react'
import Formulario from './components/Formulario'
import Lista from './components/Lista'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [tempo, setTempo] = useState(0)
  const [filtro, setFiltro] = useState('Todas')

  function adicionarTarefa(texto) {
    const novaTarefa = {
      id: Date.now(),
      texto,
      concluida: false
    }

    setTarefas([...tarefas, novaTarefa])
  }

  function concluirTarefa(id) {
    setTarefas(tarefas.map((tarefa) =>
      tarefa.id === id
        ? { ...tarefa, concluida: !tarefa.concluida }
        : tarefa
    ))
  }

  function excluirTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id))
  }

  const pendentes = tarefas.filter(t => !t.concluida).length
  const concluidas = tarefas.filter(t => t.concluida).length

  const progresso = tarefas.length === 0
    ? 0
    : Math.round((concluidas / tarefas.length) * 100)

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === 'Pendentes') return !tarefa.concluida
    if (filtro === 'Concluídas') return tarefa.concluida
    return true
  })

  useEffect(() => {
    document.title = `${pendentes} tarefas pendentes`
  }, [pendentes])

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTempo((anterior) => anterior + 1)
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  return (
    <div>
      <h1>Gerenciador de Tarefas</h1>

      <p>Tempo na página: {tempo} segundos</p>

      <div className="resumo">
        <div>
          <h3>Total</h3>
          <strong>{tarefas.length}</strong>
        </div>

        <div>
          <h3>Pendentes</h3>
          <strong>{pendentes}</strong>
        </div>

        <div>
          <h3>Concluídas</h3>
          <strong>{concluidas}</strong>
        </div>
      </div>

      <div className="progresso">
        <p>Progresso: {progresso}%</p>
        <div className="barra">
          <div style={{ width: `${progresso}%` }} />
        </div>
      </div>

      <Formulario adicionarTarefa={adicionarTarefa} />

      <Lista
        tarefas={tarefasFiltradas}
        concluirTarefa={concluirTarefa}
        excluirTarefa={excluirTarefa}
        filtro={filtro}
        setFiltro={setFiltro}
      />
    </div>
  )
}

export default App
