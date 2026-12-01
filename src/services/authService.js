import api from "./api"

async function signUp(formData) {
  await api.post("/auth/sign-up", formData)
}

async function signIn(formData) {
  const response = await api.post("/auth/sign-in", formData)
  localStorage.setItem("token", response.data.accessToken)
  return response.data.user
}

async function getCurrentUser() {
  const response = await api.get("/auth/me")
  return response.data
}

async function updateUser(userId, userBody) {
  const response = await api.put(`/auth/${userId}`, userBody)
  return response.data
}

function logout() {
  localStorage.removeItem("token")
}
async function getAllUsers() {
  const response = await api.get("/auth/all-users")
  return response.data
}

export { 
  signUp,
  signIn, 
  getCurrentUser, 
  updateUser, 
  logout, 
  getAllUsers 
}
