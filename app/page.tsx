"use client"

import { useState } from "react"

type Todo = {
  id: number
  text: string
  completed: boolean
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Learn React hooks", completed: false },
    { id: 2, text: "Build a portfolio", completed: false },
    { id: 3, text: "Apply for jobs", completed: false },
  ])
  const [input, setInput] = useState("")
  const [filter, setFilter] = useState("all")

function addTodo() {
  if (input == "") return

  const newTodo = {
    id: Date.now(),
    text: input,
    completed: false
  }

  // adding the new todo to the list
  todos.push(newTodo)
  setTodos(todos)
  setInput("")

}

  function toggleTodo(id: number) {
    // find the todo and flip completed
    const updated = todos.map((todo) => {
      if (todo.id == id) {
        todo.completed = !todo.completed
        return todo
      }
      return todo
    })
    setTodos(updated)
    console.log("toggled todo id:", id)
  }

function deleteTodo(id: number) {
  // remove todo from list
  todos.filter((todo) => todo.id !== id)
  setTodos(todos)
  console.log("deleted todo id:", id)
}

  // filter the todos based on selected filter
  const filteredTodos = todos.filter((todo) => {
    if (filter == "active") return !todo.completed
    if (filter == "completed") return todo.completed
    return true
  })

const completedCount = filteredTodos.filter((t) => t.completed).length
  const totalCount = filteredTodos.length

  return (
    <main className="min-h-screen bg-gray-950 flex flex-col items-center p-8">
      <div className="w-full max-w-md flex flex-col gap-4">

        <div>
          <h1 className="text-2xl font-bold text-white">Todo App</h1>
          <p className="text-gray-400 text-sm mt-1">{completedCount} of {totalCount} completed</p>
        </div>

        {/* input to add new todo */}
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key == "Enter") {
                addTodo()
              }
            }}
            placeholder="Add a new task..."
            className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder:text-gray-500 outline-none focus:border-gray-500 transition"
          />
          <button
            onClick={addTodo}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition"
          >
            Add
          </button>
        </div>

        {/* filter buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded-full text-sm transition ${filter == "all" ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`px-3 py-1 rounded-full text-sm transition ${filter == "active" ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"}`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-3 py-1 rounded-full text-sm transition ${filter == "completed" ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"}`}
          >
            Completed
          </button>
        </div>

        {/* list of todos */}
        <div className="flex flex-col gap-2">
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="w-4 h-4 accent-blue-600 cursor-pointer"
              />
              <span className={`flex-1 text-sm ${todo.completed ? "line-through text-gray-500" : "text-white"}`}>
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-gray-600 hover:text-red-400 transition text-xs"
              >
                delete
              </button>
            </div>
          ))}
        </div>

        {filteredTodos.length == 0 && (
          <p className="text-gray-600 text-sm text-center">No tasks here</p>
        )}

      </div>
    </main>
  )
}