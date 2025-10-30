import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ 
  tasks = [], 
  onDeleteTask = () => {}, 
  onToggleCompletion = () => {},
  onStartDragging = () => {},
  onUpdatePosition = () => {},
  onStopDragging = () => {}
}) => {
  return (
    <div className="task-container" style={{ position: 'relative', minHeight: '300px' }}>
      {tasks.length === 0 ? (
        <div className="empty-list">No tasks yet. Add one above!</div>
      ) : (
        tasks.map((task, index) => (
          <TaskItem
            key={task.id}
            task={task}
            index={index}
            onDeleteTask={onDeleteTask}
            onToggleCompletion={onToggleCompletion}
            onStartDragging={onStartDragging}
            onUpdatePosition={onUpdatePosition}
            onStopDragging={onStopDragging}
          />
        ))
      )}
    </div>
  );
};

export default TaskList;