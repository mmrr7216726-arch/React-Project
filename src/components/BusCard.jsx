// import { useState } from "react";

// function BusCard({ routeNumber, destination, driver, status, departureTime, platform }) {
//   const [showDetails, setShowDetails] = useState(false);

//   const getStatusClass = (status) => {
//     if (status === "On Time") return "status-on-time";
//     if (status === "Delayed") return "status-delayed";
//     if (status === "Arrived") return "status-arrived";
//     return "";
//   };

//   return (
//     <div className="bus-card">
//       <div className="bus-card-header">
//         <h2>Route {routeNumber}</h2>
//         <span className={`status-badge ${getStatusClass(status)}`}>{status}</span>
//       </div>
//       <p className="destination">📍 {destination}</p>
      
//       <button 
//         className="toggle-btn"
//         onClick={() => setShowDetails(!showDetails)}
//       >
//         {showDetails ? "Hide Details ▲" : "Show Details ▼"}
//       </button>

//       {showDetails && (
//         <div className="bus-details">
//           <p><strong>Driver:</strong> {driver}</p>
//           <p><strong>Departure:</strong> {departureTime}</p>
//           <p><strong>Platform:</strong> {platform}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default BusCard;

import { useState } from "react";

function BusCard({
  id,
  routeNumber,
  destination,
  driver,
  status,
  departureTime,
  platform,
  onStatusChange,
}) {
  const [showDetails, setShowDetails] = useState(false);

  const getStatusClass = (status) => {
    if (status === "On Time") return "status-on-time";
    if (status === "Delayed") return "status-delayed";
    if (status === "Arrived") return "status-arrived";
    return "";
  };

  return (
    <div className="bus-card">
      <div className="bus-card-header">
        <h2>Route {routeNumber}</h2>
        <span
          className={`status-badge ${getStatusClass(status)} clickable`}
          onClick={() => onStatusChange(id)}
          title="Click to change status"
        >
          {status}
        </span>
      </div>
      <p className="destination">📍 {destination}</p>

      <button
        className="toggle-btn"
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "Hide Details ▲" : "Show Details ▼"}
      </button>

      {showDetails && (
        <div className="bus-details">
          <p>
            <strong>Driver:</strong> {driver}
          </p>
          <p>
            <strong>Departure:</strong> {departureTime}
          </p>
          <p>
            <strong>Platform:</strong> {platform}
          </p>
        </div>
      )}
    </div>
  );
}

export default BusCard;