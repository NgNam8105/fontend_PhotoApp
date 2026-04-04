/**
 * fetchModel - Fetch a model from the web server.
 *
//  * @param {string} url      The URL to issue the GET request.
//  *
//  */
// function fetchModel(url) {
//   const models = null;
//   return models;
// }

// export default fetchModel;

// File: lib/fetchModelData.js

function fetchModel(url) {
  return new Promise(function (resolve, reject) {
    // Gọi API tới server
    fetch(url)
      .then((response) => {
        // Nếu server báo lỗi (ví dụ: 404 Not Found, 500 Server Error)
        if (!response.ok) {
          reject(new Error(`HTTP error! status: ${response.status}`));
        }
        // Ép kiểu dữ liệu trả về sang JSON
        return response.json();
      })
      .then((data) => {
        // Trả dữ liệu thành công về cho Component
        resolve(data);
      })
      .catch((error) => {
        // Bắt lỗi nếu mạng rớt hoặc server sập
        reject(error);
      });
  });
}

export default fetchModel;
