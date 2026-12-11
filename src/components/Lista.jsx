
function Lista({ tarefas, concluirTarefa, excluirTarefa, filtro, setFiltro }) {
  return (
    <div>
      <h2>Minhas tarefas</h2>

      <div className="filtros">
        <button onClick={() => setFiltro('Todas')}>
          Todas
        </button>

        <button onClick={() => setFiltro('Pendentes')}>
          Pendentes
        </button>

        <button onClick={() => setFiltro('Concluídas')}>
          Concluídas
        </button>
      </div>

      {tarefas.length === 0 ? (
        <p>Nenhuma tarefa encontrada.</p>
      ) : (
        <ul>
          {tarefas.map((tarefa) => (
            <li key={tarefa.id}>
              <span
                style={{
                  textDecoration: tarefa.concluida ? 'line-through' : 'none',
                  color: tarefa.concluida ? '#888' : '#342b40'
                }}
              >
                {tarefa.texto}
              </span>

              <button onClick={() => concluirTarefa(tarefa.id)}>
                {tarefa.concluida ? 'Desfazer' : 'Concluir'}
              </button>

              <button onClick={() => excluirTarefa(tarefa.id)}>
                Excluir
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Lista
