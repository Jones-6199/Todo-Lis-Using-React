import { useState } from "react";

function App() {
  const [devices, setDevices] = useState([
    { id: 1, title: "MacBook" },
    { id: 2, title: "LapTop" },
    { id: 3, title: "Tablet" },
    { id: 4, title: "Ipad" },
  ]);

  const [deviceInputValue, setDeviceInputValue] = useState("");
  const [editingDeviceId, setEditingDeviceId] = useState(null); 
  const [editingDeviceTitle, setEditingDeviceTitle] = useState(""); 

  
  const handleDeleteDevice = (idToRemove) => {
    const updatedDevices = devices.filter((device) => device.id !== idToRemove);
    setDevices(updatedDevices);
  };


  const handleStartEditing = (device) => {
    setEditingDeviceId(device.id);
    setEditingDeviceTitle(device.title);
  };


  const handleUpdateDevice = () => {
    const updatedDevices = devices.map((device) => {

      if (device.id === editingDeviceId) {
        return { ...device, title: editingDeviceTitle };
      }
 
      return device;
    });

    setDevices(updatedDevices);
    setEditingDeviceId(null); 
    setEditingDeviceTitle(""); 
  };

  const handleCancelEditing = () => {
    setEditingDeviceId(null);
    setEditingDeviceTitle("");
  };

  const myDevicesList = devices.map((device) => {
    const isEditing = device.id === editingDeviceId;

    return (
      <div key={device.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
        {isEditing ? (
          <>
            <input
              type="text"
              value={editingDeviceTitle}
              onChange={(e) => setEditingDeviceTitle(e.target.value)}
            />
            <button onClick={handleUpdateDevice} style={{ marginLeft: '10px' }}>Save</button>
            <button onClick={handleCancelEditing} style={{ marginLeft: '5px' }}>Cancel</button>
          </>
        ) : (
          <>
            <ul>
              <li>{device.title}</li>
            </ul>
            <button onClick={() => handleStartEditing(device)} style={{ marginLeft: '10px' }}>
              Edit
            </button>
            <button onClick={() => handleDeleteDevice(device.id)} style={{ marginLeft: '5px' }}>
              Delete
            </button>
          </>
        )}
      </div>
    );
  });

  return (
    <main style={{
      marginLeft:'500px'
    }}>
      {myDevicesList}

      <div style={{ marginTop: '20px' }}>
        <label>Add</label>
        <input
          type="text"
          onChange={(e) => setDeviceInputValue(e.target.value)}
          value={deviceInputValue}
        />
        <button
          onClick={() => {
            const newDevice = {
              id: devices.length > 0 ? devices[devices.length - 1].id + 1 : 1,
              title: deviceInputValue,
            };
            setDevices([...devices, newDevice]);
            setDeviceInputValue("");
          }}
        >
          Add Device
        </button>
      </div>
    </main> 
  );
}

export default App;