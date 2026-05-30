import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";
import axios from "axios";

const AdminDashboard = () => {
  // 1. FIXED: State was commented out
  const [activeTab, setActiveTab] = useState("dashboard");
  const [questions, setQuestions] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalQuestions: 0 });

  const [newQuestion, setNewQuestion] = useState({
    question: "",
    role: "",
    answer: "",
    keywords: ""
  });

  const roles = [
    "HTML_CSS",
    "JAVASCRIPT",
    "REACT_JS_DEVELOPER",
    "MY_SQL_DEVELOPER",
    "JAVA_CORE_DEVELOPER",
    "SPRINGBOOT",
    "JAVA_FULL_STACK_DEVELOPER"
  ];

  // ================= FETCH DATA =================
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:8081/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const fetchQuestions = async () => {
    try {
      const res = await axios.get("http://localhost:8081/admin/questions/all");
      setQuestions(res.data);
    } catch (err) {
      console.error("Error fetching questions:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8081/user/all");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchQuestions();
    fetchUsers();
  }, []);

  // ================= ADD QUESTION =================
  const handleAddQuestion = async () => {
    if (!newQuestion.question || !newQuestion.role || !newQuestion.answer || !newQuestion.keywords) {
      alert("Please fill all fields, including keywords ❌");
      return;
    }

    try {
      await axios.post("http://localhost:8081/admin/questions/add", newQuestion);
      alert("Question Added ✅");
      setNewQuestion({ question: "", role: "", answer: "", keywords: "" }); 
      fetchQuestions();
      fetchStats();
      setActiveTab("questions");
    } catch (err) {
      console.error(err);
      alert("Error adding question ❌");
    }
  };

  // ================= UPDATE QUESTION =================
  const handleUpdate = async (q) => {
    const updatedText = prompt("Edit Question:", q.question);
    const updatedAnswer = prompt("Edit Answer:", q.answer);

    if (updatedText && updatedAnswer) {
      try {
        const updatedObj = { ...q, question: updatedText, answer: updatedAnswer };
        await axios.put(`http://localhost:8081/admin/questions/update/${q.id}`, updatedObj);
        alert("Updated successfully ✅");
        fetchQuestions();
      } catch (err) {
        console.error(err);
        alert("Update failed ❌");
      }
    }
  };

  // ================= DELETE QUESTION =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this question?")) return;
    try {
      await axios.delete(`http://localhost:8081/admin/questions/delete/${id}`);
      setQuestions(questions.filter((q) => q.id !== id));
      fetchStats();
      alert("Deleted successfully ✅");
    } catch (err) {
      console.error(err);
      alert("Error deleting ❌");
    }
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      window.location.href = "/Login";
    }
  };

  // ================= RENDER CONTENT =================
  const renderContent = () => {
    switch (activeTab) {
      case "add":
        return (
          <div className="add-container">
            <div className="form-card">
              <div className="form-header">
                <h2>Add New Question</h2>
                <p>Fill in all details for the grading system</p>
              </div>
              <div className="form-body">
                <div className="input-group">
                  <label>Question Text</label>
                  <input
                    type="text"
                    placeholder="Enter the technical question..."
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                  />
                </div>

                <div className="input-group">
                  <label>Target Role</label>
                  <select
                    value={newQuestion.role}
                    onChange={(e) => setNewQuestion({ ...newQuestion, role: e.target.value })}
                  >
                    <option value="">-- Select Role --</option>
                    {roles.map(r => <option key={r} value={r}>{r.replace(/_/g, " ")}</option>)}
                  </select>
                </div>

                <div className="input-group">
                  <label>Detailed Answer</label>
                  <textarea
                    placeholder="Provide the ideal answer..."
                    value={newQuestion.answer}
                    onChange={(e) => setNewQuestion({ ...newQuestion, answer: e.target.value })}
                  />
                </div>

                <div className="input-group">
                  <label>Grading Keywords (Comma Separated)</label>
                  <input
                    type="text"
                    placeholder="e.g., Virtual DOM, State, Hooks"
                    value={newQuestion.keywords}
                    onChange={(e) => setNewQuestion({ ...newQuestion, keywords: e.target.value })}
                  />
                  <p className="input-hint">Used to automatically grade user responses.</p>
                </div>

                <button className="submit-btn" onClick={handleAddQuestion}>
                  Add to Question Bank
                </button>
              </div>
            </div>
          </div>
        );

      case "questions":
  return (
    <div className="manage-questions">
      <h2>Manage Questions by Role</h2>
      <div className="roles-grid">
        {roles.map((roleName) => {
          const filteredQuestions = questions.filter((q) => q.role === roleName);
          return (
            <div key={roleName} className="role-section-card">
              <div className="role-header">
                <h3>{roleName.replace(/_/g, " ")}</h3>
                <span className="count-badge">{filteredQuestions.length}</span>
              </div>
              <div className="questions-scroll-area">
                {filteredQuestions.length === 0 ? (
                  <p className="no-data">Empty</p>
                ) : (
                  filteredQuestions.map((q) => (
                    <div key={q.id} className="question-item">
                      <p><strong>Q:</strong> {q.question}</p>
                      
                      {/* --- ADDED ANSWER AND KEYWORDS HERE --- */}
                      <p className="ans-text"><strong>Ans:</strong> {q.answer}</p>
                      <p className="keyword-text"><strong>Keywords:</strong> {q.keywords}</p>
                      {/* --------------------------------------- */}

                      <div className="action-buttons">
                        <button className="edit-btn" onClick={() => handleUpdate(q)}>Update</button>
                        <button className="delete-btn" onClick={() => handleDelete(q.id)}>Delete</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
         

      case "users":
        return (
          <div className="users-container">
            <div className="users-header">
              <h2>Registered Platform Users</h2>
              <span className="user-count-badge">{users.length} Total</span>
            </div>
            <div className="table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Full Name</th>
                    <th>Email Address</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr><td colSpan="5" className="no-data">No users found.</td></tr>
                  ) : (
                    users.map((u, i) => (
                      <tr key={u.id}>
                        <td>{i + 1}</td>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td><span className="status-badge">Active</span></td>
                        <td><button className="user-delete-btn">Remove</button></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      default:
        return (
          <div className="dashboard-stats">
            <h1 className="dashboard-title">Admin Dashboard Overview</h1>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-header">
                  <h3>Total Registered Users</h3>
                  <span className="stat-icon">👥</span>
                </div>
                <div className="stat-body">
                  <p className="stat-number">{stats.totalUsers}</p>
                  <p className="stat-label">Active Platform Users</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-header">
                  <h3>Total Questions Bank</h3>
                  <span className="stat-icon">❓</span>
                </div>
                <div className="stat-body">
                  <p className="stat-number">{stats.totalQuestions}</p>
                  <p className="stat-label">Across 7 Technical Roles</p>
                </div>
              </div>
              <div className="stat-card coming-soon">
                <div className="stat-header">
                  <h3>Mock Interviews</h3>
                  <span className="stat-icon">🎓</span>
                </div>
                <div className="stat-body">
                  <p className="stat-number">Coming Soon</p>
                  <p className="stat-label">Feature in Development</p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  // 2. FIXED: Corrected the Sidebar and Main content structure
  return (
    <div className="admin-dashboard">
      <div className="sidebar">
        <div className="logo"><h2>InterviewIQ</h2></div>
        <ul>
          <li className={activeTab === "dashboard" ? "active" : ""} onClick={() => setActiveTab("dashboard")}>Dashboard</li>
          <li className={activeTab === "add" ? "active" : ""} onClick={() => setActiveTab("add")}>Add Question</li>
          <li className={activeTab === "questions" ? "active" : ""} onClick={() => setActiveTab("questions")}>Manage Questions</li>
          <li className={activeTab === "users" ? "active" : ""} onClick={() => setActiveTab("users")}>Users</li>
          <li className="logout-li" onClick={handleLogout}>Logout</li>
        </ul>
      </div>
      <div className="main-content">
        <div className="top-nav"><span>Welcome, Admin</span></div>
        <div className="content-area">{renderContent()}</div>
      </div>
    </div>
  );
};

export default AdminDashboard;