import React, { useState, useEffect } from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData"; // IMPORT HÀM FETCH

function UserList() {
  // BƯỚC 1: Tạo state để chứa dữ liệu, mặc định là null
  const [users, setUsers] = useState(null);

  // BƯỚC 2: Dùng useEffect để gọi API ngay khi component được tải lên
  useEffect(() => {
    fetchModel("http://localhost:8080/user/list")
      .then((data) => {
        setUsers(data); // Cập nhật state bằng dữ liệu server trả về
      })
      .catch((err) => console.log(err));
  }, []); // Mảng rỗng [] nghĩa là chỉ chạy 1 lần duy nhất

  // BƯỚC 3: Hiển thị chữ "Đang tải" trong lúc chờ server trả dữ liệu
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
