import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // API Call
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setFilteredUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  // Filter Function
  const handleFilter = (e) => {
    const value = e.target.value;
    setSearch(value);

    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredUsers(filtered);
  };

  return (
    <div className="container">
      <h1>User List</h1>

      <input
        type="text"
        placeholder="Search User..."
        value={search}
        onChange={handleFilter}
      />

      {loading ? (
        <div className="loader"></div>
      ) : (
        <div className="card-container">
          {filteredUsers.map((user) => (
            <div className="card" key={user.id}>
              <h2>{user.name}</h2>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Phone:</strong> {user.phone}
              </p>
              <p>
                <strong>City:</strong> {user.address.city}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;