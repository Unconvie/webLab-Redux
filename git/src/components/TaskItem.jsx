import { useDispatch } from 'react-redux'
import { toggleTask } from '../tasksSlice'

function TaskItem({ task }) {
  const dispatch = useDispatch()

  return (
    <div className="task-item">
      <div className="task-top">
        <button type="button" onClick={() => dispatch(toggleTask(task.id))}>
          {task.completed ? '✓' : '⭕'}
        </button>
        <div className={'task-text' + (task.completed ? ' done' : '')}>
          {task.text}
        </div>
      </div>
      <div className="task-info">
        <span className="tag">{task.category}</span>
        <span>Дата: {task.createdAt}</span>
      </div>
    </div>
  )
}

export default TaskItem
