import React, { useState, useEffect } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function UserComments() {
  const { userId } = useParams();
  const [comments, setComments] = useState(null);

  useEffect(() => {
    fetchModel(`/api/comment/user/${userId}`)
      .then((data) => setComments(data))
      .catch((err) => console.log(err));
  }, [userId]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (!comments)
    return <Typography sx={{ p: 2 }}>Đang tải bình luận...</Typography>;
  if (comments.length === 0)
    return (
      <Typography sx={{ p: 2 }}>Người dùng chưa có bình luận nào.</Typography>
    );

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Tất cả bình luận
      </Typography>
      <Grid container spacing={2}>
        {comments.map((c) => (
          <Grid item xs={12} sm={6} md={4} key={c._id}>
            <Card
              component={Link}
              to={`/photos/${c.user._id}/${c.photo._id}`}
              sx={{ textDecoration: "none", height: "100%" }}
            >
              <CardMedia
                component="img"
                height="140"
                image={`http://localhost:8081/images/${c.photo.file_name}`}
                alt="thumbnail"
              />
              <CardContent>
                <Typography variant="body2" gutterBottom>
                  {c.comment}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {c.user.first_name} {c.user.last_name} ·{" "}
                  {formatDate(c.date_time)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default UserComments;