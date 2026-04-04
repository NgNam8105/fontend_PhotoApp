import { useState, useEffect } from "react";
import {
  Typography,
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  Divider,
  Box,
  Button,
} from "@mui/material";
import { useParams, Link, useNavigate } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function UserPhotos({ advanced }) {
  const { userId, photoId } = useParams();
  const navigate = useNavigate();
  const [photos, setPhotos] = useState(null);

  useEffect(() => {
    fetchModel(`http://localhost:8080/photosOfUser/${userId}`)
      .then((data) => setPhotos(data))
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

  if (!photos) return <Typography sx={{ p: 2 }}>Đang tải...</Typography>;
  if (photos.length === 0)
    return <Typography sx={{ p: 2 }}>Chưa có ảnh.</Typography>;

  const renderSinglePhoto = (photo) => {
    const imagePath = `http://localhost:8080/images/${photo.file_name}`;
    return (
      <Card
        key={photo._id}
        sx={{ mb: 5, maxWidth: 800, mx: "auto", boxShadow: 3 }}
      >
        <CardHeader title={`Ngày đăng: ${formatDate(photo.date_time)}`} />
        <CardMedia
          component="img"
          image={imagePath}
          sx={{ maxHeight: 500, objectFit: "contain", bgcolor: "#e0e0e0" }}
        />
        <CardContent>
          <Typography variant="h6">Bình luận</Typography>
          <Divider sx={{ mb: 2 }} />
          {photo.comments && photo.comments.length > 0 ? (
            photo.comments.map((c) => (
              <Box
                key={c._id}
                sx={{ mb: 2, bgcolor: "#f5f5f5", p: 1.5, borderRadius: 1 }}
              >
                <Typography variant="subtitle2">
                  <Link to={`/users/${c.user._id}`}>
                    {c.user.first_name} {c.user.last_name}
                  </Link>
                  <Typography component="span" variant="caption" sx={{ ml: 1 }}>
                    ({formatDate(c.date_time)})
                  </Typography>
                </Typography>
                <Typography variant="body2">{c.comment}</Typography>
              </Box>
            ))
          ) : (
            <Typography variant="body2">Chưa có bình luận.</Typography>
          )}
        </CardContent>
      </Card>
    );
  };

  if (!advanced) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography variant="h4" sx={{ mb: 3 }}>
          Danh sách ảnh
        </Typography>
        {photos.map(renderSinglePhoto)}
      </Box>
    );
  }

  // 1. Tìm vị trí (index) của bức ảnh hiện tại. Nếu URL không có photoId, mặc định là ảnh đầu tiên (index = 0)
  let currentIndex = 0;
  if (photoId) {
    const foundIndex = photos.findIndex((p) => p._id === photoId);
    if (foundIndex !== -1) currentIndex = foundIndex;
  }

  const currentPhoto = photos[currentIndex];

  const handleStep = (newIndex) => {
    navigate(`/photos/${userId}/${photos[newIndex]._id}`);
  };

  return (
    <Box sx={{ p: 2 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4">Chế độ xem nâng cao</Typography>
        <Box>
          <Button
            variant="contained"
            disabled={currentIndex === 0}
            onClick={() => handleStep(currentIndex - 1)}
            sx={{ mr: 2 }}
          >
            &lt; Prev
          </Button>
          <Button
            variant="contained"
            disabled={currentIndex === photos.length - 1}
            onClick={() => handleStep(currentIndex + 1)}
          >
            Next &gt;
          </Button>
        </Box>
      </Box>

      {renderSinglePhoto(currentPhoto)}
    </Box>
  );
}

export default UserPhotos;
