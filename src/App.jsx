import { useState } from "react";

const initialTeam = [
  {
    id: 1,
    name: "Mehdi Bouchachi",
    role: "Frontend Developer",
    department: "Engineering",
    salary: 4500,
    performance: 82,
    status: "active",
  },
  {
    id: 2,
    name: "Amin El Amrani",
    role: "UI/UX Designer",
    department: "Design",
    salary: 4000,
    performance: 91,
    status: "active",
  },
];

export default function App() {
  const [team, setTeam] = useState(initialTeam);
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const departments = ["All", ...new Set(team.map((m) => m.department))];

  const filtered =
    departmentFilter === "All"
      ? team
      : team.filter((m) => m.department === departmentFilter);

  const totalPayroll = team.reduce((acc, m) => acc + m.salary, 0);
  const avgPerformance =
    Math.round(team.reduce((acc, m) => acc + m.performance, 0) / team.length) ||
    0;

  function toggleStatus(id) {
    setTeam((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: m.status === "active" ? "leave" : "active" }
          : m,
      ),
    );
  }

  function removeMember(id) {
    setTeam((prev) => prev.filter((m) => m.id !== id));
  }

  function addMember(member) {
    setTeam((prev) => [...prev, member]);
    setShowForm(false);
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Startup Collective</h1>
          <p>Elegant team overview & performance insights</p>
        </div>

        <div className="stats">
          <div>
            <span>Payroll</span>
            <strong>€{totalPayroll}</strong>
          </div>
          <div>
            <span>Avg Performance</span>
            <strong>{avgPerformance}%</strong>
          </div>
        </div>
      </header>

      <div className="toolbar">
        <div className="filters">
          {departments.map((dept) => (
            <button
              key={dept}
              className={departmentFilter === dept ? "active" : ""}
              onClick={() => setDepartmentFilter(dept)}
            >
              {dept}
            </button>
          ))}
        </div>

        <button className="add-btn" onClick={() => setShowForm(true)}>
          + Add Member
        </button>
      </div>

      {showForm && <AddMemberForm onAdd={addMember} />}

      <main className="grid">
        {filtered.map((member) => (
          <div className="card" key={member.id}>
            <div className="card-top">
              <div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>

              <span
                className={
                  member.status === "active" ? "badge active" : "badge leave"
                }
              >
                {member.status}
              </span>
            </div>

            <div className="meta">
              <div>
                <span>Department</span>
                <strong>{member.department}</strong>
              </div>

              <div>
                <span>Salary</span>
                <strong>€{member.salary}</strong>
              </div>
            </div>

            <div className="performance">
              <span>Performance</span>
              <div className="bar">
                <div
                  className="fill"
                  style={{ width: `${member.performance}%` }}
                />
              </div>
            </div>

            <div className="actions">
              <button onClick={() => toggleStatus(member.id)}>Toggle</button>
              <button
                className="danger"
                onClick={() => removeMember(member.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

function AddMemberForm({ onAdd }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !role || !department || !salary) return;

    onAdd({
      id: Date.now(),
      name,
      role,
      department,
      salary: Number(salary),
      performance: Math.floor(Math.random() * 40) + 60,
      status: "active",
    });

    setName("");
    setRole("");
    setDepartment("");
    setSalary("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        placeholder="Full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <input
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />
      <input
        placeholder="Salary (€)"
        type="number"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />
      <button>Add Member</button>
    </form>
  );
}
