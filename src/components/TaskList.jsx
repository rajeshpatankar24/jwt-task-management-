import { format } from 'date-fns';

const TaskList = ({ tasks, onEdit, onDelete, onStatusChange }) => {
  const handleStatusChange = (task, newStatus) => {
    onStatusChange({ ...task, status: newStatus });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return format(new Date(dateString), 'MMM dd, yyyy');
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'status-completed';
      case 'in-progress': return 'status-in-progress';
      case 'pending': return 'status-pending';
      default: return 'status-pending';
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="no-tasks">
        <p>No tasks found. Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div 
          key={task.id} 
          className={`task-card ${getStatusClass(task.status)} ${task.isOverdue ? 'overdue' : ''}`}
        >
          <div className="task-header">
            <h3 className="task-title">{task.title}</h3>
            <div className="task-actions">
              <button 
                onClick={() => onEdit(task)}
                className="edit-btn"
                title="Edit task"
              >
                ✏️
              </button>
              <button 
                onClick={() => onDelete(task.id)}
                className="delete-btn"
                title="Delete task"
              >
                🗑️
              </button>
            </div>
          </div>

          {task.description && (
            <p className="task-description">{task.description}</p>
          )}

          <div className="task-meta">
            <div className="task-info">
              <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
                {task.priority.toUpperCase()}
              </span>
              <span className="due-date">
                📅 {formatDate(task.dueDate)}
                {task.isOverdue && <span className="overdue-label">OVERDUE</span>}
              </span>
            </div>

            <div className="status-controls">
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task, e.target.value)}
                className={`status-select ${getStatusClass(task.status)}`}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="task-dates">
            <small>Created: {format(new Date(task.createdAt), 'MMM dd, yyyy')}</small>
            {task.updatedAt !== task.createdAt && (
              <small>Updated: {format(new Date(task.updatedAt), 'MMM dd, yyyy')}</small>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;