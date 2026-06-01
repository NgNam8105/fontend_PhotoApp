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
import LoginRegister from"./components/LoginRegister";
import UserComments from "./components/UserComments";
const App = () => {
  const [advanced, setAdvanced] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [triggerUpdate, setTriggerUpdate] = useState(0);
return (
    <Router>
      <Box sx={{ minHeight: '100vh', backgroundColor: '#f4f6f8' }}>
        
        {/* Truyền currentUser xuống TopBar để nó xử lý giao diện hiển thị tên và nút Logout */}
        <TopBar 
          advanced={advanced} 
          setAdvanced={setAdvanced} 
          currentUser={currentUser} 
          setCurrentUser={setCurrentUser} 
          setTriggerUpdate={setTriggerUpdate}
        />
        
        <Box sx={{ p: 3 }}>
          {currentUser ? (
            /* ==============================================================
               TRẠNG THÁI 1: ĐÃ ĐĂNG NHẬP (Hiển thị đầy đủ chức năng)
               ============================================================== */
            <Grid container spacing={3}>
              
              {/* CỘT TRÁI: DANH SÁCH USER */}
              <Grid item xs={12} sm={4} md={3}>
                <Paper sx={{ height: 'calc(100vh - 120px)', overflowY: 'auto', p: 2, borderRadius: 2, boxShadow: 3 }}>
                  <UserList triggerUpdate={triggerUpdate}/>
                </Paper>
              </Grid>
              
              {/* CỘT PHẢI: NỘI DUNG CHÍNH */}
              <Grid item xs={12} sm={8} md={9}>
                <Paper sx={{ height: 'calc(100vh - 120px)', overflowY: 'auto', p: 4, borderRadius: 2, boxShadow: 3 }}>
                  <Routes>
                    <Route path="/users/:userId" element={<UserDetail />} />
                    <Route path="/photos/:userId/:photoId" element={<UserPhotos advanced={advanced} setTriggerUpdate={setTriggerUpdate}/>} />
                    <Route path="/photos/:userId" element={<UserPhotos advanced={advanced} setTriggerUpdate={setTriggerUpdate}/>} />
                    
                    <Route path="/comments/:userId" element={<UserComments />} />

                    <Route path="/users" element={
                      <Typography variant="h6" color="textSecondary" align="center" sx={{ mt: 5 }}>
                        👈 Vui lòng chọn một người dùng từ danh sách
                      </Typography>
                    } />
                    {/* Nếu đã đăng nhập mà gõ bậy URL, đá về /users */}
                    <Route path="*" element={<Navigate to="/users" replace />} />
                  </Routes>
                </Paper>
              </Grid>
              
            </Grid>
          ) : (
            /* ==============================================================
               TRẠNG THÁI 2: CHƯA ĐĂNG NHẬP (Khóa App, chỉ hiện màn hình Login)
               ============================================================== */
            <Grid container justifyContent="center">
              <Grid item xs={12} sm={8} md={5}>
                <Paper sx={{ p: 4, mt: 8, borderRadius: 2, boxShadow: 3 }}>
                  <Routes>
                    {/* Truyền hàm setCurrentUser xuống để khi đăng nhập thành công, LoginRegister gọi hàm này để cập nhật App */}
                    <Route path="/login" element={<LoginRegister onLoginSuccess={(user) => setCurrentUser(user)} />} />
                    
                    {/* ĐÁP ỨNG YÊU CẦU: Mọi Deep Link khi chưa đăng nhập đều bị đá văng về trang /login */}
                    <Route path="*" element={<Navigate to="/login" replace />} />
                  </Routes>
                </Paper>
              </Grid>
            </Grid>
          )}
        </Box>
      </Box>
    </Router>
  );
};

export default App;