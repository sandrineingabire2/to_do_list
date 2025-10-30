import React from 'react';

const TaskItem = ({ 
  task, 
  index, 
  onDeleteTask, 
  onToggleCompletion,
  onStartDragging,
  onUpdatePosition,
  onStopDragging
}) => {
  const handleMouseDown = (e) => {
    // Only start dragging on the task item itself, not on buttons or checkbox
    if (e.target.className === 'delete-btn' || e.target.className === 'task-checkbox') {
      return;
    }
    onStartDragging(task.id, e.clientX, e.clientY);
    
    // Add event listeners for mouse move and mouse up
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };
  
  const handleMouseMove = (e) => {
    onUpdatePosition(task.id, e.clientX, e.clientY);
  };
  
  const handleMouseUp = () => {
    onStopDragging(task.id);
    
    // Remove event listeners
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };
  
  // Ensure position exists with default values
  const position = task.position || { x: 0, y: 0 };
  
  return (
    <div
      className={`task-item ${task.isDragging ? 'dragging' : ''}`}
      style={{
        position: 'absolute',
        left: position.x,
        top: position.y,
        cursor: 'move',
        zIndex: task.isDragging ? 1000 : 1,
        background: 'white',
        padding: '10px',
        borderRadius: '4px',
        boxShadow: task.isDragging ? '0 5px 10px rgba(0,0,0,0.3)' : '0 2px 5px rgba(0,0,0,0.1)',
        width: '250px'
      }}
      onMouseDown={handleMouseDown}
    >
      <input 
        type="checkbox" 
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggleCompletion(task.id)}
      />
      <span className={`task-content ${task.completed ? 'task-completed' : ''}`}>
        {task.text}
      </span>
      <button 
        className="delete-btn" 
        onClick={() => onDeleteTask(task.id)}
        aria-label="Delete task"
      >
        ×
      </button>
    </div>
  );
};

export default TaskItem;