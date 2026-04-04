import { useState } from "react";
import { Grid, Paper, Typography, Box } from "@mui/material";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import "./App.css";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";

const App = () => {
  const [advanced, setAdvanced] = useState(false);
return (
    <Router>
      {/* Bao bọc toàn bộ app bằng một Box nền xám */}
      <Box sx={{ minHeight: '100vh', backgroundColor: '#f4f6f8' }}>
        
        {/* Thanh TopBar sẽ tự động chiếm toàn bộ chiều ngang ở trên cùng */}
        <TopBar advanced={advanced} setAdvanced={setAdvanced} />
        
        {/* Thêm padding (p: 3) để tách giao diện ra khỏi mép màn hình */}
        <Box sx={{ p: 3 }}>
          <Grid container spacing={3}>
            
            {/* CỘT TRÁI: DANH SÁCH USER */}
            <Grid item xs={12} sm={4} md={3}>
              <Paper sx={{ height: 'calc(100vh - 120px)', overflowY: 'auto', p: 2, borderRadius: 2, boxShadow: 3 }}>
                <UserList />
              </Paper>
            </Grid>
            
            {/* CỘT PHẢI: NỘI DUNG CHÍNH */}
            <Grid item xs={12} sm={8} md={9}>
              <Paper sx={{ height: 'calc(100vh - 120px)', overflowY: 'auto', p: 4, borderRadius: 2, boxShadow: 3 }}>
                <Routes>
                  <Route path="/users/:userId" element={<UserDetail />} />
                  <Route path="/photos/:userId/:photoId" element={<UserPhotos advanced={advanced} />} />
                  <Route path="/photos/:userId" element={<UserPhotos advanced={advanced} />} />
                  <Route path="/users" element={
                    <Typography variant="h6" color="textSecondary" align="center" sx={{ mt: 5 }}>
                      👈 Vui lòng chọn một người dùng từ danh sách
                    </Typography>
                  } />
                  <Route path="/" element={<Navigate to="/users" replace />} />
                </Routes>
              </Paper>
            </Grid>
            
          </Grid>
        </Box>
      </Box>
    </Router>
  );
};

export default App;
