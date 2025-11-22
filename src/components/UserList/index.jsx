import React, { useEffect, useState } from "react";
import { Divider, List, ListItemText, ListItemButton } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import "./styles.css";

import fetchModel from "../../lib/fetchModelData";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchModel("https://7s373w-8081.csb.app/api/user/list")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user list:", error);
      });
  }, []);

  console.log(users);

  return (
    <div>
      <List component="nav">
        {users.map((user, index) => (
          <div key={user._id}>
            <ListItemButton component={RouterLink} to={`/users/${user._id}`}>
              <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </ListItemButton>

            {index < users.length - 1 && <Divider />}
          </div>
        ))}
      </List>
    </div>
  );
}

export default UserList;
