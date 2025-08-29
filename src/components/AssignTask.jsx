import React, { useState, useEffect } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";
import { createTodoApi, getUsersApi } from "../services/allApi";
import { useNavigate } from "react-router-dom";

function AssignTask() {
  const [task, setTask] = useState({ title: "", description: "", status: "pending", assignedTo: "" });
  const [users, setUsers] = useState([]);

  const token = sessionStorage.getItem("token");
  const user = JSON.parse(sessionStorage.getItem("user"));

  const reqHeader = { Authorization: `Bearer ${token}` };
  const loggedInUserId = user?._id;
  
  const navigate = useNavigate();

  
const fetchUsers = async () => {
  try {
    const res = await getUsersApi(reqHeader);
    console.log("Users API response:", res);

    const usersList = res.data ? res.data : res;

    if (Array.isArray(usersList)) {
      setUsers(usersList);
    } else {
      toast.error("Unexpected users format");
      console.error("Users not an array:", usersList);
    }
  } catch (err) {
    toast.error("Failed to load users");
    console.error(err);
  }
};


  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAssign = async () => {
    if (!task.title || !task.description || !task.assignedTo) {
      toast.warning("Please fill all fields");
      return;
    }
    try {
      const res = await createTodoApi(task, reqHeader);
      if (res.status === 201) {
        toast.success("Task assigned successfully!");
        setTimeout(() => navigate("/dashboard"), 1500);
      } else {
        toast.error("Failed to assign task");
      }
    } catch (err) {
      toast.error("Error assigning task");
    }
  };

  return (
    <Container className="my-5">
      <Card className="p-4 shadow">
        <h3 style={{ color: "#9b59b6" }}>Assign a Task</h3>
        <Form>
          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              placeholder="Task Title"
              value={task.title}
              onChange={(e) => setTask({ ...task, title: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              placeholder="Task Description"
              value={task.description}
              onChange={(e) => setTask({ ...task, description: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">


    <Form.Select
  value={task.assignedTo}
  onChange={(e) => setTask({ ...task, assignedTo: e.target.value })}
>
  <option value="">Select a user</option>
  {users
    .filter((u) => u._id !== loggedInUserId) 
    .map((u) => (
      <option key={u._id} value={u._id}>
        {u.username} ({u.email})
      </option>
    ))}
</Form.Select>


          </Form.Group>

          <Button
            style={{
              backgroundColor: "#9b59b6",
              borderColor: "#9b59b6",
              color: "#fff",
            }}
            onClick={handleAssign}
          >
            Assign Task
          </Button>
        </Form>
      </Card>

      <ToastContainer position="top-center" autoClose={2000} theme="colored" />
    </Container>
  );
}

export default AssignTask;
