import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  tasks: [
    {
      id: 1,
      text: 'Изучить React',
      completed: false,
      createdAt: '24.05.2026',
      category: 'Учёба'
    },
    {
      id: 2,
      text: 'Купить продукты',
      completed: true,
      createdAt: '23.05.2026',
      category: 'Дом'
    }
  ],
  nextId: 3
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask(state, action) {
      var text = action.payload.text
      var category = action.payload.category
      var date = new Date().toLocaleDateString('ru-RU')
      state.tasks.push({
        id: state.nextId,
        text: text,
        completed: false,
        createdAt: date,
        category: category
      })
      state.nextId = state.nextId + 1
    },
    toggleTask(state, action) {
      var task = state.tasks.find(function (t) {
        return t.id === action.payload
      })
      if (task) {
        task.completed = !task.completed
      }
    },
    deleteTask(state, action) {
      state.tasks = state.tasks.filter(function (t) {
        return t.id !== action.payload
      })
    },
    clearCompleted(state) {
      state.tasks = state.tasks.filter(function (t) {
        return !t.completed
      })
    },
    loadState(state, action) {
      state.tasks = action.payload.tasks
      state.nextId = action.payload.nextId
    }
  }
})

export const { addTask, toggleTask, deleteTask, clearCompleted, loadState } = tasksSlice.actions
export default tasksSlice.reducer

export function selectAllTasks(state) {
  return state.tasks.tasks
}

export function selectActiveTasks(state) {
  return state.tasks.tasks.filter(function (t) {
    return !t.completed
  })
}

export function selectCompletedTasks(state) {
  return state.tasks.tasks.filter(function (t) {
    return t.completed
  })
}

export function selectNextId(state) {
  return state.tasks.nextId
}
