/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 */
const baseURL = "http://localhost:8081";
function fetchModel(url) {
  return new Promise(function (resolve, reject) {
    // const baseURL = "http://localhost:8081";
    const fullURL = url.startsWith("http") ? url : `${baseURL}${url}`;

    fetch(fullURL, { credentials: "include" })
      .then((response) => {
        if (!response.ok) {
          reject(new Error(`HTTP error! status: ${response.status}`));
        }
        return response.json();
      })
      .then((data) => {
        resolve(data);
      })
      .catch((error) => {
        reject(error);
      });
  });
}

export function postModel(url , data){
  return new Promise(function(resolve, reject){
    const fullURL = url.startsWith("http") ? url : `${baseURL}${url}`;
    fetch(fullURL, {
      method: "POST",
      headers:{
        "Content-Type":"application/json",
      },
      body: data ? JSON.stringify(data) : undefined,
      credentials: "include",
    })
    .then((response) => {
      if(!response.ok){
        reject(new Error(`HTTP error! status: ${response.status}`))
      }
      return response.json();
    })
    .then((data) => resolve(data))
    .catch((error) => reject(error));
  })
}

export function uploadPhoto(url, formData){
  return new Promise(function (resolve, reject){
    const fullURL = url.startsWith("http") ? url : `${baseURL}${url}`
    fetch(fullURL , {
      method: "POST",
      body: formData,
      credentials: "include",
    }) 
    .then((response) => {
      if(!response.ok){
        reject(new Error(`lỗi tải lên! `))
      }
      return response.json();
    })
    .then((data) => resolve(data))
    .catch((error) => reject(error));
  });
}
export default fetchModel;