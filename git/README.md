# Менеджер задач (Redux)

Проект сделан на основе лабораторной работы `taskManager`. Список задач перенесён из `useState` в Redux Toolkit.

## Запуск

```
npm install
npm run dev
```

## Как изменилась архитектура

В `taskManager` массив задач и `nextId` хранились в `useState` в `App.jsx`, изменения делались через `setTasks`.

После Redux:
- задачи лежат в store (`tasksSlice`)
- `App.jsx`, `AddTask`, `TaskItem` читают данные через `useSelector`
- изменения через `dispatch` и actions
- поиск и фильтр по категории остались в `useState` в `App.jsx` (это только отображение)
- `useEffect` для `localStorage` остался в `App.jsx`

## Редьюсеры (tasksSlice.js)

- `addTask` — добавление задачи
- `toggleTask` — выполнено / не выполнено
- `deleteTask` — удаление одной задачи
- `clearCompleted` — удалить все выполненные
- `loadState` — загрузка из localStorage

## Селекторы

- `selectAllTasks` — все задачи
- `selectActiveTasks` — активные
- `selectCompletedTasks` — выполненные
