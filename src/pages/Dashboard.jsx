import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";
import { getAssignedByMeApi, getAssignedToMeApi } from "../services/allApi";


function Dashboard() {
  const [assignedByMe, setAssignedByMe] = useState([]);
  const [assignedToMe, setAssignedToMe] = useState([]);

  const token = sessionStorage.getItem("token");
  const reqHeader = { Authorization: `Bearer ${token}` };

  const fetchAssignedTasks = async () => {
    try {
      const byMe = await getAssignedByMeApi(reqHeader);
      if (byMe.status === 200) setAssignedByMe(byMe.data);

      const toMe = await getAssignedToMeApi(reqHeader);
      if (toMe.status === 200) setAssignedToMe(toMe.data);
    } catch (err) {
      toast.error("Failed to fetch assigned tasks");
    }
  };

  useEffect(() => {
    fetchAssignedTasks();
  }, []);

  const renderTimeline = (tasks, type) => (
    <div className="timeline">
      {tasks.length === 0 && <p className="text-muted">No tasks {type}.</p>}
      {tasks.map((task) => (
        <Card key={task._id} className="mb-3 p-3 shadow-sm">
          <h6>{task.title}</h6>
          <p className="mb-1">{task.description}</p>
          <small className="text-muted">
            {new Date(task.createdAt).toLocaleString()}
          </small>
          <div>
            <span className={`badge ${task.status === "completed" ? "bg-success" : "bg-warning"} mt-2`}>
              {task.status}
            </span>
          </div>
{type === "assigned by you" && task.assignedTo && (
  <div className="mt-1">
    <strong>Assigned To:</strong> {task.assignedTo?.username || "N/A"}
  </div>
)}

{type === "assigned to you" && task.assignedBy && (
  <div className="mt-1">
    <strong>Assigned By:</strong> {task.assignedBy?.username || "N/A"}
  </div>
)}


        </Card>
      ))}
    </div>
  );

  return (
    <Container className="my-5">
      <h2 className="mb-4 text-center" style={{ color: "#9b59b6" }}>
        Task Dashboard
      </h2>

      <Row>
        <Col md={6}>
          <h5 className="mb-3 text-primary">Tasks Assigned By Me</h5>
          {renderTimeline(assignedByMe, "assigned by you")}
        </Col>
        <Col md={6}>
          <h5 className="mb-3 text-success">Tasks Assigned To Me</h5>
          {renderTimeline(assignedToMe, "assigned to you")}
        </Col>
      </Row>

      <ToastContainer position="top-center" autoClose={2000} theme="colored" />
    </Container>
  );
}

export default Dashboard;
