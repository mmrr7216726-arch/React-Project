from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()


class Bus(BaseModel):
    routeNumber: str
    destination: str
    driver: str
    departureTime: str
    platform: str
    status: str


buses = [
    {
        "id": 1,
        "routeNumber": "101",
        "destination": "Downtown Station",
        "driver": "Ahmed Hassan",
        "departureTime": "08:30 AM",
        "platform": "A1",
        "status": "On Time"
    },

    {
        "id": 2,
        "routeNumber": "205",
        "destination": "Airport Terminal 3",
        "driver": "Sarah Amer",
        "departureTime": "09:00 AM",
        "platform": "B2",
        "status": "Delayed"
    },

    {
        "id": 3,
        "routeNumber": "305",
        "destination": "University Campus",
        "driver": "Michael Chen",
        "departureTime": "11:45 AM",
        "platform": "B3",
        "status": "Arrived"
    },

    {
        "id": 4,
        "routeNumber": "312",
        "destination": "Shopping Mall",
        "driver": "Emily Davis",
        "departureTime": "09:15 AM",
        "platform": "C1",
        "status": "On Time"
    },

    {
        "id": 5,
        "routeNumber": "204",
        "destination": "Sports Complex",
        "driver": "James Wilson",
        "departureTime": "09:30 AM",
        "platform": "B1",
        "status": "Delayed"
    },

    {
        "id": 6,
        "routeNumber": "156",
        "destination": "Medical Center",
        "driver": "Ahmed Khaled",
        "departureTime": "10:00 AM",
        "platform": "A2",
        "status": "On Time"
    },

    {
        "id": 7,
        "routeNumber": "185",
        "destination": "Airport Terminal 4",
        "driver": "Sadie Sink",
        "departureTime": "11:00 AM",
        "platform": "C2",
        "status": "On Time"
    }
]


##############################################################
##############################################################

@app.get("/buses")
def get_buses():
    return {"buses": buses}

# #################

@app.get("/buses/{bus_id}")
def get_bus(bus_id: int):
    for bus in buses:
        if bus["id"] == bus_id:
            return bus
    raise HTTPException(status_code=404, detail="Bus not found")
    
# #################

@app.post("/buses")
def create_bus(bus: Bus):
    new_id = len(buses) + 1
    new_bus = {
        "id": new_id,
        "route": bus.route,
        "destination": bus.destination,
        "driver": bus.driver,
        "departure_time": bus.departure_time,
        "platform": bus.platform,
        "status": bus.status
    }
    buses.append(new_bus)
    return {"message": "Bus created successfully", "bus": new_bus}

# #################

@app.put("/buses/{bus_id}")
def update_bus(bus_id: int, updated_bus: Bus):
    for bus in buses:
        if bus["id"] == bus_id:
            bus["route"] = updated_bus.route
            bus["destination"] = updated_bus.destination
            bus["driver"] = updated_bus.driver
            bus["departure_time"] = updated_bus.departure_time
            bus["platform"] = updated_bus.platform
            bus["status"] = updated_bus.status
            return {"message": "Bus updated successfully", "bus": bus}
    raise HTTPException(status_code=404, detail="Bus not found")

# #################

@app.delete("/buses/{bus_id}")
def delete_bus(bus_id: int):
    for bus in buses:
        if bus["id"] == bus_id:
            buses.remove(bus)
            return {"message": "Bus deleted successfully"}
    raise HTTPException(status_code=404, detail="Bus not found")