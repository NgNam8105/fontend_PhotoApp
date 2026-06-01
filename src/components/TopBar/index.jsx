import React, { useState, useEffect, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Checkbox,
  FormControlLabel,
  Box,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import {postModel, uploadPhoto} from "../../lib/fetchModelData";

function TopBar({ currentUser, setCurrentUser, advanced, setAdvanced , setTriggerUpdate}) {
  const location = useLocation();
  const pathParts = location.pathname.split("/");
  const contextType = pathParts[1];
  const currentUserId = pathParts[2];
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [contextText, setContextText] = useState("Trang chủ");

  useEffect(() => {
    if (currentUserId) {
      fetchModel(`/api/user/${currentUserId}`)
        .then((user) => {
          const fullName = `${user.first_name} ${user.last_name}`;
          if (contextType === "users") {
            setContextText(`Chi tiết của: ${fullName}`);
          } else if (contextType === "photos") {
            setContextText(`Ảnh của: ${fullName}`);
          } else if (contextType === "comments") {
            setContextText(`Bình luận của: ${fullName}`);
          }
        })
        .catch((err) => console.log(err));
    } else {
      setContextText("Trang chủ");
    }
  }, [currentUserId, contextType]);

  const handleLogout = () => {
    fetch("http://localhost:8081/admin/logout", {
      method: "POST"
    })
    .then(() => {
      setCurrentUser(null);
      navigate("/login");
    })
    .catch((err) => console.log(err));
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if(file){
      const formData = new FormData();
      formData.append("photo", file);
      uploadPhoto("/api/photo/new", formData)
      .then(() => {
        alert("tải ảnh lên thành công");

        fileInputRef.current.value = "";

        navigate(`/photos/${currentUser._id}`);

        const event = new CustomEvent("photo-add");
        window.dispatchEvent(event)

        if (setTriggerUpdate) {
            setTriggerUpdate((prev) => prev + 1); 
        }
      })
      .catch((err) => {
        alert("lỗi tải ảnh " + err.message);
      })
    }
  }

  return (
    <AppBar position="static">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" color="inherit">
          Ngô Bá Nam PhotoApp
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          {currentUser ? (
            <>
            <input 
            type="file"
            accept="image/*"
            style={{display: "none"}}
            ref={fileInputRef}
            onChange = {handleFileChange}
            />
            <button color="secondary" variant="contained" size="small"
            onClick={() => fileInputRef.current.click()}>
              Add Photo
            </button>

            <Typography variant="body1">Hi {currentUser.first_name}</Typography>
            <button color="inherit" variant="outlined" size="small" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Typography variant="body1">Please Login</Typography>
          )}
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