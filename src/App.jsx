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
    setItem([...item, input])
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
      i === index ? editValue : val
    )
    setItem(updated)
    setEditIndex(null)
    setEditValue('')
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

          // 🔥 IF-ELSE LOGIC
          if (editIndex === index) {
            content = (
              <>
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />

                <div className="btn_group">
                  <button
                    className="edit_btn"
                    onClick={() => saveEdit(index)}
                  >
                    Save
                  </button>

                  <button
                    className="delete_btn"
                    onClick={() => setEditIndex(null)}
                  >
                    Cancel
                  </button>
                </div>
              </>
            )
          } else {
            content = (
              <>
                <span>{task}</span>

                <div className="btn_group">
                  <button
                    className="edit_btn"
                    onClick={() => {
                      setEditIndex(index)
                      setEditValue(task)
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="delete_btn"
                    onClick={() => deleteItem(index)}
                  >
                    Delete
                  </button>
                </div>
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