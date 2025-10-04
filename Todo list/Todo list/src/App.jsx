import React from 'react'

function App() {
  const [task, setTask] = React.useState('');
  const [tasks, setTasks] = React.useState([
    {id: Date.now(), task: 'Learn React', completed: false},
    {id: Date.now() + 1, task: 'Learn React', completed: true},
    {id: Date.now() + 2, task: 'Practice React', completed: false}
  ]);

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? {...task, completed: !task.completed} : task
    ));
  }

  const addTask = (e) => {
    e.preventDefault();
    if (task.trim() === '') return;
    const newTask = {
      id: Date.now(),
      task: task.trim(),
      completed: false
    };
    setTasks([...tasks, newTask]);
    setTask('');
  };

  const handleChange = (e) => {
    setTask(e.target.value);
  };

  return (
    <div className="todo-container">
      <form onSubmit={addTask}>
        <input 
          type="text" 
          placeholder='Add a new task' 
          value={task} 
          onChange={handleChange} 
        />
        <button type="submit">Add Task</button>
      </form>
      <h3>Pending Tasks</h3> 
      <ol className="todo-list">
        {
          tasks.filter(item => !item.completed).map((item) => (
            <li key={item.id} className="fade-in">
              {item.task}
              <button onClick={() => deleteTask(item.id)}>X</button>
              <button onClick={() => toggleTask(item.id)}>Mark As Completed</button>
            </li>
          ))
        }
      </ol> 
      <h3>Completed Tasks</h3>  
      <ol className="todo-list">
        {
          tasks.filter(item => item.completed).map((item) => (
            <li key={item.id} className="fade-in">
              {item.task}
              <button onClick={() => deleteTask(item.id)}>X</button>
              <button onClick={() => toggleTask(item.id)}>Mark As Pending</button>
            </li>
          ))
        }
      </ol> 
    </div>
  )
}

export default App
