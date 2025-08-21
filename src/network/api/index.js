const BASE_URL = "http://localhost:4000/";

const fetchData = async (endpoint, options) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, options);
    const isJson = response.headers
      .get("content-type")
      ?.includes("application/json");

    const data = isJson ? await response.json() : await response.text();

    return response.ok ? data : Promise.reject(data);
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

export const loginUser = (email, password) => {
  return fetchData("api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
};

export const registerUser = (name, email, password, userType = "Normal") => {
  return fetchData("api/auth/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password, userType }),
  });
};

export const fetchAllUsers = () => {
  return fetchData("api/users", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const fetchUser = (_id) => {
  return fetchData(`api/profile/${_id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const deleteUser = (_id) => {
  return fetchData(`api/users/${_id}`, {
    method: "DELETE",
    redirect: "follow",
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const updateUser = (userId, loggedInUser, isAdmin, userType) => {
  return fetchData(`api/admin/update-user/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ loggedInUser, isAdmin, userType }),
  });
};

export const fetchAllPosts = () => {
  return fetchData("api/posts", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
};
