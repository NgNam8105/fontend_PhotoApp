import React, { useState, useEffect } from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Box,
  Chip,
  Stack,
} from "@mui/material";
import { Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function UserList({ triggerUpdate }) {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    fetchModel("/api/user/list")
      .then((data) => {
        setUsers(data);
      })
      .catch((err) => console.log(err));
  }, [triggerUpdate]);

  if (!users) {
    return <Typography sx={{ p: 2 }}>Đang tải danh sách...</Typography>;
  }

  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="h6" sx={{ p: 2 }}>
        Người dùng
      </Typography>
      <Divider />
      <List component="nav" disablePadding>
        {users.map((user) => (
          <React.Fragment key={user._id}>
            <ListItem disablePadding>
              <ListItemButton component={Link} to={`/users/${user._id}`}>
                <ListItemText
                  primary={`${user.first_name} ${user.last_name}`}
                />
                <Stack direction="row" spacing={1}>
                  <Chip
                    label={user.photoCount}
                    size="small"
                    color="success"
                    sx={{ minWidth: 40 }}
                  />
                  <Chip
                    label={user.commentCount}
                    size="small"
                    color="error"
                    sx={{ minWidth: 40 }}
                    component={Link}
                    to={`/comments/${user._id}`}
                    clickable
                  />
                </Stack>
              </ListItemButton>
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </Box>
  );
}

export default UserList;