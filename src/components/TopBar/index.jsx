import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Checkbox,
  FormControlLabel, Box
} from "@mui/material";
import { useLocation } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function TopBar({ advanced, setAdvanced }) {
  const location = useLocation();
  const pathParts = location.pathname.split("/");
  const contextType = pathParts[1];
  const currentUserId = pathParts[2];

  const [contextText, setContextText] = useState("Trang chủ");

  useEffect(() => {
    // Nếu URL có chứa ID của người dùng thì mới gọi API
    if (currentUserId) {
      fetchModel(`http://localhost:8080/user/${currentUserId}`)
        .then((user) => {
          const fullName = `${user.first_name} ${user.last_name}`;
          if (contextType === "users") {
            setContextText(`Chi tiết của: ${fullName}`);
          } else if (contextType === "photos") {
            setContextText(`Ảnh của: ${fullName}`);
          }
        })
        .catch((err) => console.log(err));
    } else {
      setContextText("Trang chủ"); // Nếu đang ở /users (danh sách)
    }
  }, [currentUserId, contextType]); // Chạy lại mỗi khi URL đổi

  return (
    <AppBar position="static">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" color="inherit">
          PhotoApp
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* CHECKBOX EXTRA CREDIT */}
          <FormControlLabel
            control={
              <Checkbox
                checked={advanced}
                onChange={(e) => setAdvanced(e.target.checked)}
                color="default"
              />
            }
            label="Enable Advanced Features"
            sx={{ color: "white" }}
          />
          <Typography variant="h6" color="inherit">
            {contextText}
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
