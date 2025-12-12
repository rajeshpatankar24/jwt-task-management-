import { useState, useEffect, useMemo } from 'react';
import { getAllTasks, createTask, updateTask, deleteTask, searchTasks } from '../services/api';
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import SearchBar from './SearchBar';

const Dashboard = ({ user, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  // Task counts for filter buttons
  const taskCounts = useMemo(() => ({
    all: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
    overdue: tasks.filter(t => t.isOverdue).length,
  }), [tasks]);

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getAllTasks();
      setTasks(res.data);
      filterTasks(res.data, activeFilter);
    } catch (err) {
      setError('Failed to fetch tasks');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter tasks based on status
  const filterTasks = (taskList, filter) => {
    let filtered = [...taskList];
    
    switch (filter) {
      case 'pending':
        filtered = taskList.filter(task => task.status === 'pending');
        break;
      case 'in-progress':
        filtered = taskList.filter(task => task.status === 'in-progress');
        break;
      case 'completed':
        filtered = taskList.filter(task => task.status === 'completed');
        break;
      case 'overdue':
        filtered = taskList.filter(task => task.isOverdue);
        break;
      default:
        filtered = taskList;
    }
    
    setFilteredTasks(filtered);
  };

  // Handle filter change
  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    filterTasks(tasks, filter);
  };

  // Handle search
  const handleSearch = async (searchTerm) => {
    if (!searchTerm.trim()) {
      filterTasks(tasks, activeFilter);
      return;
    }

    try {
      const res = await searchTasks(searchTerm);
      setFilteredTasks(res.data);
    } catch (err) {
      setError('Search failed');
      console.error('Search error:', err);
    }
  };

  // Handle task submission (create/update)
  const handleTaskSubmit = async (taskData) => {
    try {
      setError(null);
      
      if (editingTask) {
        await updateTask(editingTask.id, taskData);
      } else {
        await createTask(taskData);
      }
      
      await fetchTasks();
      setShowForm(false);
      setEditingTask(null);
    } catch (err) {
      setError('Failed to save task');
      console.error('Task submit error:', err);
    }
  };

  // Handle task deletion
  const handleTaskDelete = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      setError(null);
      await deleteTask(taskId);
      await fetchTasks();
    } catch (err) {
      setError('Failed to delete task');
      console.error('Delete error:', err);
    }
  };

  // Handle task edit
  const handleTaskEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  // Initialize tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Task Management Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button onClick={onLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        {/* Error Display */}
        {error && (
          <div className="error-banner">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="error-close">×</button>
          </div>
        )}

        {/* Dashboard Controls */}
        <div className="dashboard-controls">
          <SearchBar onSearch={handleSearch} />
          
          <div className="filter-buttons">
            <button 
              className={activeFilter === 'all' ? 'active' : ''}
              onClick={() => handleFilterChange('all')}
            >
              All ({taskCounts.all})
            </button>
            <button 
              className={activeFilter === 'pending' ? 'active' : ''}
              onClick={() => handleFilterChange('pending')}
            >
              Pending ({taskCounts.pending})
            </button>
            <button 
              className={activeFilter === 'in-progress' ? 'active' : ''}
              onClick={() => handleFilterChange('in-progress')}
            >
              In Progress ({taskCounts.inProgress})
            </button>
            <button 
              className={activeFilter === 'completed' ? 'active' : ''}
              onClick={() => handleFilterChange('completed')}
            >
              Completed ({taskCounts.completed})
            </button>
            <button 
              className={`${activeFilter === 'overdue' ? 'active' : ''} overdue-btn`}
              onClick={() => handleFilterChange('overdue')}
            >
              Overdue ({taskCounts.overdue})
            </button>
          </div>

          <button 
            className="add-task-btn"
            onClick={() => {
              setEditingTask(null);
              setShowForm(true);
            }}
          >
            + Add New Task
          </button>
        </div>

        {/* Task Form Modal */}
        {showForm && (
          <TaskForm
            task={editingTask}
            onSubmit={handleTaskSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingTask(null);
            }}
          />
        )}

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onEdit={handleTaskEdit}
          onDelete={handleTaskDelete}
          onStatusChange={handleTaskSubmit}
        />
      </div>
    </div>
  );
};

export default Dashboard;