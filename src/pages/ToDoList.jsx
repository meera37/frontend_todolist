import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Badge } from 'react-bootstrap';
import { toast, ToastContainer } from 'react-toastify';
import { getTodosApi, createTodoApi, updateTodoApi, deleteTodoApi } from '../services/allApi';
import { useNavigate } from 'react-router-dom';

function ToDoList() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState({ title: '', description: '', status: 'pending' });
  const [editTodoId, setEditTodoId] = useState(null);
  const [editTodoData, setEditTodoData] = useState({ title: '', description: '', status: '' });

  const token = sessionStorage.getItem('token');
  const reqHeader = { Authorization: `Bearer ${token}` };
  const user = JSON.parse(sessionStorage.getItem("user"));


  const navigate = useNavigate()

  const fetchTodos = async () => {
  const result = await getTodosApi(reqHeader);
  if (result.status === 200) {
    const user = JSON.parse(sessionStorage.getItem("user"));
    const filtered = result.data.filter(todo => 
      todo.assignedTo?._id === user._id
    );
    setTodos(filtered);
  } else {
    toast.error("Failed to fetch todos.");
  }
};


  useEffect(() => {
    fetchTodos();
  }, []);

  const handleCreate = async () => {
    if (!newTodo.title || !newTodo.description) {
      toast.warning('Please fill all fields.');
      return;
    }
    const result = await createTodoApi(
  { ...newTodo, assignedTo: user._id },
   reqHeader
 );
    if (result.status === 201) {
      toast.success('Todo added!');
      setNewTodo({ title: '', description: '', status: 'pending' });
      fetchTodos();
    } else {
      toast.error('Failed to add todo.');
    }
  };

  const handleUpdate = async (id) => {
    if (!editTodoData.title || !editTodoData.description) {
      toast.warning('Please fill all fields.');
      return;
    }
    const result = await updateTodoApi(id, editTodoData, reqHeader);
    if (result.status === 200) {
      toast.success('Todo updated!');
      setEditTodoId(null);
      setEditTodoData({ title: '', description: '', status: '' });
      fetchTodos();
    } else {
      toast.error('Failed to update todo.');
    }
  };

  const handleDelete = async (id) => {
    const result = await deleteTodoApi(id, reqHeader);
    if (result.status === 200) {
      setTodos(todos.filter(t => t._id !== id));
      toast.success('Todo deleted!');
      fetchTodos();
    } else {
      toast.error('Failed to delete todo.');
    }
  };

  return (
    <Container className="my-5">
      {/* <h2 className="mb-4 text-center" style={{ color: '#9b59b6' }}>My Todos</h2> */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{ color: "#9b59b6" }}>My Todos</h2>
        <Button
  style={{ backgroundColor: "#9b59b6", borderColor: "#9b59b6", color: "#fff" }}
  onClick={() => navigate("/assign-task")}
>
  Assign New Task
</Button>

        <Button style={{
          backgroundColor: "#9b59b6",
          borderColor: "#9b59b6",
          color: "#fff",
        }}
         onClick={() => navigate("/dashboard")}>
          Go to Dashboard
        </Button>
      </div>

      <Card className="mb-4 p-3 shadow">
        <Form>
          <Row className="g-2">
            <Col xs={12} md={4}>
              <Form.Group className="mb-2">
                <Form.Control
                  type="text"
                  placeholder="Title"
                  value={newTodo.title}
                  onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
                />
              </Form.Group>
            </Col>
            <Col xs={12} md={5}>
              <Form.Group className="mb-2">
                <Form.Control
                  type="text"
                  placeholder="Description"
                  value={newTodo.description}
                  onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })}
                />
              </Form.Group>
            </Col>
            <Col xs={12} md={3} className="d-grid">
              <Button className="lavender-btn w-100" onClick={handleCreate} >
                Add Todo
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>

      {todos.length === 0 && <p className="text-center text-muted">No todos yet.</p>}
      <Row className="g-3">
        {todos.map((todo) => (
          <Col xs={12} md={6} lg={4} key={todo._id}>
            <Card className="p-3 shadow">
              {editTodoId === todo._id ? (
                <>
                  <Form.Group className="mb-2">
                    <Form.Control
                      type="text"
                      value={editTodoData.title}
                      onChange={(e) => setEditTodoData({ ...editTodoData, title: e.target.value })}
                    />
                  </Form.Group>

                  <Form.Group className="mb-2">
                    <Form.Control
                      type="text"
                      value={editTodoData.description}
                      onChange={(e) => setEditTodoData({ ...editTodoData, description: e.target.value })}
                    />
                  </Form.Group>

                  <Form.Group className="mb-2">
                    <Form.Select
                      value={editTodoData.status}
                      onChange={(e) => setEditTodoData({ ...editTodoData, status: e.target.value })}
                    >
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                    </Form.Select>
                  </Form.Group>

                  <div className="d-flex justify-content-between mt-2">
                    <Button size="sm" className="lavender-btn" onClick={() => handleUpdate(todo._id)}>Save</Button>
                    <Button size="sm" variant="secondary" onClick={() => setEditTodoId(null)}>Cancel</Button>
                  </div>
                </>
              ) : (
                <>
                  <h5>{todo.title}</h5>
                  <p>{todo.description}</p>
                  <Badge bg={todo.status === 'completed' ? 'success' : 'warning'} className='mb-2'>
                    {todo.status}
                  </Badge>
                  {todo.assignedTo?._id === user._id && (
  <div className="d-flex justify-content-between mt-2">
    <Button size="sm" className="lavender-btn" onClick={() => {
      setEditTodoId(todo._id);
      setEditTodoData({ title: todo.title, description: todo.description, status: todo.status });
    }}>Edit</Button>
    <Button size="sm" variant="danger" onClick={() => handleDelete(todo._id)}>Delete</Button>
  </div>
)}
                </>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      <ToastContainer position="top-center" autoClose={2000} theme="colored" />
    </Container>
  );
}

export default ToDoList;

