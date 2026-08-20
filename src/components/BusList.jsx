// import BusCard from "./BusCard";

// function BusList({ buses }) {
//   if (buses.length === 0) {
//     return <p className="no-results">No buses found matching your criteria.</p>;
//   }

//   return (
//     <div className="bus-list">
//       {buses.map((bus) => (
//         <BusCard
//           key={bus.id}
//           routeNumber={bus.routeNumber}
//           destination={bus.destination}
//           driver={bus.driver}
//           status={bus.status}
//           departureTime={bus.departureTime}
//           platform={bus.platform}
//         />
//       ))}
//     </div>
//   );
// }

// export default BusList;

import BusCard from "./BusCard";

function BusList({ buses, onStatusChange }) {
  if (buses.length === 0) {
    return <p className="no-results">No buses found matching your criteria.</p>;
  }

  return (
    <div className="bus-list">
      {buses.map((bus) => (
        <BusCard
          key={bus.id}
          id={bus.id}
          routeNumber={bus.routeNumber}
          destination={bus.destination}
          driver={bus.driver}
          status={bus.status}
          departureTime={bus.departureTime}
          platform={bus.platform}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}

export default BusList;