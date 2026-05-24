import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import AddTask from './components/AddTask'
import SearchBar from './components/SearchBar'
import TaskStats from './components/TaskStats'
import TaskList from './components/TaskList'
import {
  selectAllTasks,
  selectActiveTasks,
  selectCompletedTasks,
  selectNextId,
  clearCompleted,
  loadState
} from './tasksSlice'

function App() {
  const dispatch = useDispatch()
  const tasks = useSelector(selectAllTasks)
  const activeTasks = useSelector(selectActiveTasks)
  const completedTasks = useSelector(selectCompletedTasks)
  const nextId = useSelector(selectNextId)

  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('Все')

  const filterCategories = ['Все', 'Учёба', 'Работа', 'Дом']

  useEffect(() => {
    var saved = localStorage.getItem('taskManagerTasks')
    if (saved) {
      var data = JSON.parse(saved)
      dispatch(loadState(data))
    }
  }, [dispatch])

  useEffect(() => {
    var data = {
      tasks: tasks,
      nextId: nextId
    }
    localStorage.setItem('taskManagerTasks', JSON.stringify(data))
  }, [tasks, nextId])

  var visibleTasks = tasks
  if (search !== '') {
    visibleTasks = visibleTasks.filter(function (task) {
      return task.text.toLowerCase().indexOf(search.toLowerCase()) !== -1
    })
  }
  if (filterCategory !== 'Все') {
    visibleTasks = visibleTasks.filter(function (task) {
      return task.category === filterCategory
    })
  }

  return (
    <div className="app">
      <h1>Менеджер задач</h1>
      <AddTask />
      <SearchBar value={search} onChange={setSearch} />
      <div className="panel">
        <label>Категория: </label>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          {filterCategories.map(function (cat) {
            return <option key={cat} value={cat}>{cat}</option>
          })}
        </select>
      </div>
      <TaskStats
        total={tasks.length}
        active={activeTasks.length}
        completed={completedTasks.length}
      />
      <div className="panel">
        <button type="button" onClick={() => dispatch(clearCompleted())}>
          Удалить выполненные
        </button>
      </div>
      <TaskList tasks={visibleTasks} />
    </div>
  )
}

export default App
