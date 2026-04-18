import { useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [item, setItem] = useState([])

  const [editIndex, setEditIndex] = useState(null)
  const [editValue, setEditValue] = useState('')

  // Add Task
  const AddItem = () => {
    if (input.trim().length === 0) return

    setItem([...item, { task: input, complete: false }])
    setInput('')
  }

  // Delete Task
  const deleteItem = (DeleteIndex) => {
    const deleted = item.filter((_, index) => index !== DeleteIndex)
    setItem(deleted)
  }

  // Save Edit
  const saveEdit = (index) => {
    const updated = item.map((val, i) =>
      i === index ? { ...val, task: editValue } : val
    )

    setItem(updated)
    setEditIndex(null)
    setEditValue('')
  }

  
  const handleComplete = (indexToEdit) => {
    const updated = item.map((task, index) => {
      if (index === indexToEdit) {
        return {
          ...task,
          complete: !task.complete
        }
      }
      return task
    })

    setItem(updated)
  }

  return (
    <>
      <marquee direction="right">
        <h2>Advanced Task Manager</h2>
      </marquee>

      <input
        type="text"
        placeholder="Enter Your Task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={AddItem}>Add Task</button>

      <div>
        {item.map((task, index) => {

          let content;

          if (editIndex === index) {
            content = (
              <>
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />

                <div className="btn_group">
                  <button onClick={() => saveEdit(index)}>Save</button>
                  <button onClick={() => setEditIndex(null)}>Cancel</button>
                </div>
              </>
            )
          } else {
            content = (
              <>
                <span style={{
                  textDecoration: task.complete ? "line-through" : "none"
                }}>
                  {task.task}
                </span>

                <div className="btn_group">
                  <button
                    onClick={() => {
                      setEditIndex(index)
                      setEditValue(task.task)
                    }}
                  >
                    Edit
                  </button>

                  <button onClick={() => deleteItem(index)}>
                    Delete
                  </button>
                </div>

                <input
                className='check_box'
                  type="checkbox"
                  checked={task.complete}
                  onChange={() => handleComplete(index)}
                />
              </>
            )
          }

          return (
            <div key={index} className="item_div">
              {content}
            </div>
          )
        })}
      </div>
    </>
  )
}

export default App