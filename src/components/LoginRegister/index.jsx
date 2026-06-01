import React, { useState } from "react";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { postModel } from "../../lib/fetchModelData";

function LoginRegister({ onLoginSuccess }) {
  const navigate = useNavigate();
  
  const [isLoginView, setIsLoginView] = useState(true);
  
  
  const [message, setMessage] = useState({ text: "", isError: false });

  const [formData, setFormData] = useState({
    login_name: "", password: "", confirm_password: "",
    first_name: "", last_name: "", location: "", description: "", occupation: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage({ text: "", isError: false });

    if (isLoginView) {
      // ĐĂNG NHẬP
      if (!formData.login_name || !formData.password) {
        setMessage({ text: "Vui lòng nhập tên đăng nhập và mật khẩu", isError: true });
        return;
      }
      postModel("/admin/login", { login_name: formData.login_name, password: formData.password })
        .then((user) => {
          onLoginSuccess(user);
          navigate(`/users/${user._id}`);
        })
        .catch(() => setMessage({ text: "Sai tên đăng nhập hoặc mật khẩu", isError: true }));
    } else {
      // ĐĂNG KÝ
      if (formData.password !== formData.confirm_password) {
        setMessage({ text: "Mật khẩu xác nhận không khớp!", isError: true });
        return;
      }

      postModel("/user", formData)
        .then(() => {
          setMessage({ text: "Đăng ký thành công! Vui lòng đăng nhập.", isError: false });
          // Reset form và chuyển về view đăng nhập
          setFormData({
            login_name: "", password: "", confirm_password: "",
            first_name: "", last_name: "", location: "", description: "", occupation: ""
          });
          setTimeout(() => setIsLoginView(true), 2000);
        })
        .catch((err) => setMessage({ text: err.message || "Lỗi đăng ký", isError: true }));
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", textAlign: "center" }}>
      <h2>{isLoginView ? "Đăng Nhập" : "Đăng Ký"}</h2>
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        <TextField name="login_name" label="Tên đăng nhập *" value={formData.login_name} required onChange={handleChange} />
        <TextField name="password" label="Mật khẩu *" type="password" value={formData.password} required onChange={handleChange} />
        
        {!isLoginView && (
          <>
            <TextField name="confirm_password" label="Xác nhận mật khẩu *" type="password" value={formData.confirm_password} required onChange={handleChange} />
            <TextField name="first_name" label="Họ *" value={formData.first_name} required onChange={handleChange} />
            <TextField name="last_name" label="Tên *" value={formData.last_name} required onChange={handleChange} />
            <TextField name="location" label="Địa điểm" value={formData.location} onChange={handleChange} />
            <TextField name="description" label="Mô tả bản thân" value={formData.description} onChange={handleChange} />
            <TextField name="occupation" label="Nghề nghiệp" value={formData.occupation} onChange={handleChange} />
          </>
        )}

        {/* Thông báo lỗi (đỏ) hoặc thành công (xanh) */}
        {message.text && (
          <p style={{ margin: 0, fontWeight: "bold", color: message.isError ? "red" : "green" }}>
            {message.text}
          </p>
        )}
        
        <Button type="submit" variant="outlined">
          {isLoginView ? "Đăng Nhập" : "Đăng Ký"}
        </Button>
      </form>

      <Button sx={{ mt: 2 }} onClick={() => { setIsLoginView(!isLoginView); setMessage({ text: "", isError: false }); }}>
        {isLoginView ? "Chưa có tài khoản? Đăng ký" : "Đã có tài khoản? Đăng nhập"}
      </Button>
    </div>
  );
}

export default LoginRegister;