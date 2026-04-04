import React, { useState, useEffect } from "react";
import { Typography, Button, Divider, Box } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Gọi API với userId lấy từ URL
    fetchModel(`http://localhost:8080/user/${userId}`)
      .then((data) => setUser(data))
      .catch((err) => console.log(err));
  }, [userId]); // Phải cho userId vào đây để khi đổi sang user khác, useEffect sẽ chạy lại

  if (!user)
    return (
      <Typography sx={{ p: 2 }}>Đang tải thông tin người dùng...</Typography>
    );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h3" gutterBottom>
        {user.first_name} {user.last_name}
      </Typography>
      <Divider sx={{ mb: 3 }} />

      <Typography variant="h6" color="text.secondary" gutterBottom>
        Nghề nghiệp: {user.occupation}
      </Typography>
      <Typography variant="body1" paragraph>
        <strong>Vị trí:</strong> {user.location}
      </Typography>
      <Typography variant="body1" paragraph>
        <strong>Mô tả:</strong>{" "}
        <span dangerouslySetInnerHTML={{ __html: user.description }} />
      </Typography>

      <Box sx={{ mt: 4 }}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          component={Link}
          to={`/photos/${user._id}`}
        >
          Xem kho ảnh của {user.first_name}
        </Button>
      </Box>
    </Box>
  );
}

export default UserDetail;
