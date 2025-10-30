import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    // Load tasks from localStorage if available
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const addTask = (taskText) => {
    if (taskText.trim() === '') return;
    
    const newTask = {
      id: Date.now().toString(),
      text: taskText,
      completed: false,
      position: { x: 0, y: 0 },
      isDragging: false
    };
    
    setTasks([...tasks, newTask]);
  };
  
  // Initialize positions for existing tasks that don't have position
  useEffect(() => {
    const updatedTasks = tasks.map(task => {
      if (!task.position) {
        return { ...task, position: { x: 0, y: 0 } };
      }
      return task;
    });
    
    if (JSON.stringify(updatedTasks) !== JSON.stringify(tasks)) {
      setTasks(updatedTasks);
    }
  }, [tasks]);

  // Delete a task
  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // Toggle task completion
  const toggleTaskCompletion = (taskId) => {
    setTasks(
      tasks.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Start dragging a task
  const startDragging = (taskId, clientX, clientY) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, isDragging: true, initialX: clientX, initialY: clientY } 
        : task
    ));
  };

  // Update task position while dragging
  const updateTaskPosition = (taskId, clientX, clientY) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId && task.isDragging) {
        const deltaX = clientX - task.initialX;
        const deltaY = clientY - task.initialY;
        
        return {
          ...task,
          position: {
            x: task.position.x + deltaX,
            y: task.position.y + deltaY
          },
          initialX: clientX,
          initialY: clientY
        };
      }
      return task;
    }));
  };

  // Stop dragging a task
  const stopDragging = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, isDragging: false } : task
    ));
  };

  return (
    <div className="app-container">
      <Header />
      <TaskInput onAddTask={addTask} />
      <TaskList 
        tasks={tasks} 
        onDeleteTask={deleteTask} 
        onToggleCompletion={toggleTaskCompletion}
        onStartDragging={startDragging}
        onUpdatePosition={updateTaskPosition}
        onStopDragging={stopDragging}
      />
    </div>
  );
}

export default App;