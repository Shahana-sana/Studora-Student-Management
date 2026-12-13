
import Login from "./Login.jsx";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const initialStudents = [
    { id: 1, name: "Shahana S", email: "shahana@gmail.com", course: "B.Tech", department: "AIDS", phone: "9876543210" },
    { id: 2, name: "Lavanya R", email: "lavanya@gmail.com", course: "B.Tech", department: "CSE", phone: "9876543211" },
    { id: 3, name: "Divya K", email: "divya@gmail.com", course: "B.Tech", department: "ECE", phone: "9876543212" },
    { id: 4, name: "Priya M", email: "priya@gmail.com", course: "B.Tech", department: "IT", phone: "9876543213" },
    { id: 5, name: "Sneha T", email: "sneha@gmail.com", course: "B.Tech", department: "AIDS", phone: "9876543214" }
  ];

  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem("studoraStudents");
      return savedStudents ? JSON.parse(savedStudents) : initialStudents;
    } catch {
      return initialStudents;
    }
  });

  useEffect(() => {
    localStorage.setItem("studoraStudents", JSON.stringify(students));
  }, [students]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "B.Tech",
    department: "AIDS",
    phone: ""
  });

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.id} ${student.department} ${student.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      course: "B.Tech",
      department: "AIDS",
      phone: ""
    });
    setEditingId(null);
  };

  const openRegisterPage = () => {
    resetForm();
    setMessage("");
    setActivePage("register");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setMessage("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setMessage("Phone number must contain exactly 10 digits.");
      return;
    }

    const duplicateEmail = students.some(
      (student) =>
        student.email.toLowerCase() === form.email.toLowerCase() &&
        student.id !== editingId
    );

    if (duplicateEmail) {
      setMessage("This email is already registered.");
      return;
    }

    if (editingId !== null) {
      setStudents(students.map((student) =>
        student.id === editingId
          ? { ...form, id: editingId }
          : student
      ));
      setMessage("Student updated successfully!");
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
      setMessage("Student registered successfully!");
    }

    resetForm();
    setActivePage("students");
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      department: student.department,
      phone: student.phone
    });

    setEditingId(student.id);
    setMessage("");
    setActivePage("register");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((student) => student.id !== id));
      setMessage("Student deleted successfully!");
    }
  };

  const renderStudentTable = (list) => (
    <div className="table-card">
      <h2>👥 Student List</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Department</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {list.map((student, index) => (
              <tr key={student.id}>
                <td>ST{String(index + 1).padStart(3, "0")}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>{student.department}</td>
                <td>{student.phone}</td>
                <td className="actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(student)}
                  >
                    ✎
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(student.id)}
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}

            {list.length === 0 && (
              <tr>
                <td colSpan="7" className="empty">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const pageTitles = {
    dashboard: "Dashboard",
    register: editingId ? "Edit Student" : "Register Student",
    students: "Student List",
    search: "Search Students"
  };

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">🎓</div>
          <h1>Studora <span>♡</span></h1>
          <p>Smart Student<br />Management System</p>
        </div>

        <nav>
          <button
            className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
            onClick={() => {
              setMessage("");
              setActivePage("dashboard");
            }}
          >
            ⌂ Dashboard
          </button>

          <button
            className={`nav-item ${activePage === "register" ? "active" : ""}`}
            onClick={openRegisterPage}
          >
            ＋ Register Student
          </button>

          <button
            className={`nav-item ${activePage === "students" ? "active" : ""}`}
            onClick={() => {
              setMessage("");
              setActivePage("students");
            }}
          >
            ♧ Student List
          </button>

          <button
            className={`nav-item ${activePage === "search" ? "active" : ""}`}
            onClick={() => {
              setMessage("");
              setActivePage("search");
            }}
          >
            ⌕ Search Student
          </button>
        </nav>

        <button
          className="nav-item"
          onClick={() => {
            setIsLoggedIn(false);
            setActivePage("dashboard");
          }}
        >
          🚪 Logout
        </button>

        <div className="sidebar-quote">
          Dream Big,<br />Learn More ♡
          <span>✿</span>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h2>{pageTitles[activePage]} 👋</h2>
            <p>Manage your students with ease...</p>
          </div>

          <div className="profile">👤 Shahana</div>
        </header>

        {message && (
          <p className="message" role="status">{message}</p>
        )}

        {/* DASHBOARD PAGE */}
        {activePage === "dashboard" && (
          <div className="page-content">

            <section className="stats">
              <div className="stat-card">
                <span>👥</span>
                <div>
                  <h2>{students.length}</h2>
                  <p>Total Students</p>
                </div>
              </div>

              <div className="stat-card pink">
                <span>＋</span>
                <div>
                  <h2>{students.length}</h2>
                  <p>Registered Students</p>
                </div>
              </div>

              <div className="stat-card green">
                <span>✓</span>
                <div>
                  <h2>{students.length}</h2>
                  <p>Active Students</p>
                </div>
              </div>
            </section>

            <section className="hero-banner">
              <div className="hero-decoration">📚 🎓</div>
              <div>
                <h1>Studora ♡</h1>
                <p>Smart Student Management System</p>
                <small>Organize • Manage • Grow</small>
              </div>
            </section>

            <div className="table-card">
              <h2>Welcome to Studora!</h2>
              <p>Manage your student records easily using the sidebar.</p>
              <br />
              <button
                className="primary-btn"
                onClick={openRegisterPage}
              >
                ＋ Register New Student
              </button>
            </div>

          </div>
        )}

        {/* REGISTER PAGE */}
        {activePage === "register" && (
          <div className="page-content">

            <section className="form-card">
              <div className="section-heading">
                <h2>
                  {editingId ? "Edit Student Details" : "Register New Student"}
                </h2>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-grid">

                  <label>
                    Student Name *
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter student name"
                    />
                  </label>

                  <label>
                    Email Address *
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                    />
                  </label>

                  <label>
                    Course
                    <select
                      name="course"
                      value={form.course}
                      onChange={handleChange}
                    >
                      <option>B.Tech</option>
                      <option>B.E</option>
                      <option>B.Sc</option>
                      <option>BCA</option>
                      <option>MCA</option>
                    </select>
                  </label>

                  <label>
                    Department
                    <select
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                    >
                      <option>AIDS</option>
                      <option>CSE</option>
                      <option>ECE</option>
                      <option>IT</option>
                      <option>EEE</option>
                      <option>MECH</option>
                    </select>
                  </label>

                  <label>
                    Phone Number *
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="10 digit phone number"
                      maxLength="10"
                      inputMode="numeric"
                    />
                  </label>

                </div>

                <button type="submit" className="primary-btn">
                  {editingId ? "Update Student" : "Register Student"}
                </button>

                <button
                  type="button"
                  className="close-btn"
                  style={{ marginLeft: "12px" }}
                  onClick={() => {
                    resetForm();
                    setMessage("");
                    setActivePage("students");
                  }}
                >
                  Cancel
                </button>

              </form>
            </section>

          </div>
        )}

        {/* STUDENT LIST PAGE */}
        {activePage === "students" && (
          <div className="page-content">

            <button
              className="primary-btn"
              style={{ marginBottom: "20px" }}
              onClick={openRegisterPage}
            >
              ＋ Add Student
            </button>

            {renderStudentTable(students)}

          </div>
        )}

        {/* SEARCH PAGE */}
        {activePage === "search" && (
          <div className="page-content">

            <section className="toolbar">
              <input
                className="search-input"
                placeholder="⌕ Search by name, ID, email or department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </section>

            {renderStudentTable(filteredStudents)}

          </div>
        )}

        <footer>Made with ♡ by Shahana | Studora © 2026</footer>

      </main>
    </div>
  );
}

export default App;
