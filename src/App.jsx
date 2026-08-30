import { useState, useEffect } from "react";
import Header from "./components/Header";
import BusList from "./components/BusList";
// import { buses as initialBuses } from "./data/buses";
import "./App.css";

function App() {
  // const [busList, setBusList] = useState(initialBuses);
  const [busList, setBusList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortByTime, setSortByTime] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
  fetch("http://127.0.0.1:8000/buses")
    .then((res) => res.json())
    .then((data) => setBusList(data.buses))
    .catch((err) => console.error("Failed to fetch buses:", err));
}, []);

  // Form state
  const [newBus, setNewBus] = useState({
    routeNumber: "",
    destination: "",
    driver: "",
    departureTime: "",
    platform: "",
  });

  // Helper: convert "08:30 AM" to minutes for sorting
  const timeToMinutes = (timeStr) => {
    if (!timeStr) return 0;
    const [time, period] = timeStr.split(" ");
    let [hours, minutes] = time.split(":").map(Number);
    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;
    return hours * 60 + minutes;
  };

  // Filter buses
  let filteredBuses = busList.filter((bus) => {
    const matchesSearch =
      bus.routeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All" || bus.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Sort by departure time if enabled
  if (sortByTime) {
    filteredBuses = [...filteredBuses].sort(
      (a, b) => timeToMinutes(a.departureTime) - timeToMinutes(b.departureTime)
    );
  }

  // Stats
  const onTimeCount = busList.filter((b) => b.status === "On Time").length;
  const delayedCount = busList.filter((b) => b.status === "Delayed").length;

  // Change status on click
  const handleStatusChange = (id) => {
    const statusCycle = { "On Time": "Delayed", Delayed: "Arrived", Arrived: "On Time" };
    setBusList((prev) =>
      prev.map((bus) =>
        bus.id === id ? { ...bus, status: statusCycle[bus.status] } : bus
      )
    );
  };

  // Add new bus
  const handleAddBus = (e) => {
    e.preventDefault();
    if (
      !newBus.routeNumber ||
      !newBus.destination ||
      !newBus.driver ||
      !newBus.departureTime ||
      !newBus.platform
    ) {
      alert("Please fill in all fields!");
      return;
    }
    const busToAdd = {
      id: busList.length > 0 ? Math.max(...busList.map((b) => b.id)) + 1 : 1,
      ...newBus,
      status: "On Time",
    };
    setBusList([...busList, busToAdd]);
    setNewBus({ routeNumber: "", destination: "", driver: "", departureTime: "", platform: "" });
    setShowForm(false);
  };

  return (
    <div className="app-container">
      <Header
        totalBuses={busList.length}
        onTimeCount={onTimeCount}
        delayedCount={delayedCount}
      />

      <div className="controls">
        <input
          type="text"
          placeholder="Search by route or destination..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <div className="control-row">
          <div className="filter-buttons">
            {["All", "On Time", "Delayed", "Arrived"].map((status) => (
              <button
                key={status}
                className={filterStatus === status ? "active" : ""}
                onClick={() => setFilterStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>

          <button
            className={`sort-btn ${sortByTime ? "active" : ""}`}
            onClick={() => setSortByTime(!sortByTime)}
          >
            {sortByTime ? "✅ Sorted by Time" : "⏰ Sort by Time"}
          </button>

          <button
            className="add-bus-toggle"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "❌ Cancel" : "➕ Add New Bus"}
          </button>
        </div>
      </div>

      {showForm && (
        <form className="add-bus-form" onSubmit={handleAddBus}>
          <h3>Add New Bus</h3>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Route Number (e.g. 101)"
              value={newBus.routeNumber}
              onChange={(e) => setNewBus({ ...newBus, routeNumber: e.target.value })}
            />
            <input
              type="text"
              placeholder="Destination"
              value={newBus.destination}
              onChange={(e) => setNewBus({ ...newBus, destination: e.target.value })}
            />
            <input
              type="text"
              placeholder="Driver Name"
              value={newBus.driver}
              onChange={(e) => setNewBus({ ...newBus, driver: e.target.value })}
            />
            <input
              type="text"
              placeholder="Departure Time (e.g. 08:30 AM)"
              value={newBus.departureTime}
              onChange={(e) => setNewBus({ ...newBus, departureTime: e.target.value })}
            />
            <input
              type="text"
              placeholder="Platform (e.g. A1)"
              value={newBus.platform}
              onChange={(e) => setNewBus({ ...newBus, platform: e.target.value })}
            />
          </div>
          <button type="submit" className="submit-btn">Add Bus</button>
        </form>
      )}

      <BusList buses={filteredBuses} onStatusChange={handleStatusChange} />
    </div>
  );
}

export default App;