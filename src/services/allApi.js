import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"


//register
export const registerApi = async(reqBody)=>{
    return await commonApi('POST',`${serverUrl}/register`, reqBody)
}

//login
export const loginApi = async(reqBody)=>{
    return await commonApi('POST',`${serverUrl}/login`,reqBody)
}

// Get todos
export const getTodosApi = async (reqHeader) => {
  return await commonApi('GET', `${serverUrl}/todos`, {}, reqHeader);
};

// Create todo
export const createTodoApi = async (reqBody, reqHeader) => {
  return await commonApi('POST', `${serverUrl}/todos`, reqBody, reqHeader);
};

// Update todo
export const updateTodoApi = async (id, reqBody, reqHeader) => {
  return await commonApi('PUT', `${serverUrl}/todos/${id}`, reqBody, reqHeader);
};

// Delete todo
export const deleteTodoApi = async (id, reqHeader) => {
  return await commonApi('DELETE', `${serverUrl}/todos/${id}`, {}, reqHeader);
};

// Assign a task to another user
export const assignTodoApi = async (id, reqBody, reqHeader) => {
  return await commonApi("PUT", `${serverUrl}/todos/${id}/assign`, reqBody, reqHeader);
};

// Get tasks assigned by me
export const getAssignedByMeApi = async (reqHeader) => {
  return await commonApi("GET", `${serverUrl}/todos/assigned/by-me`, {}, reqHeader);
};

// Get tasks assigned to me
export const getAssignedToMeApi = async (reqHeader) => {
  return await commonApi("GET", `${serverUrl}/todos/assigned/to-me`, {}, reqHeader);
};

export const getDashboardApi = async (reqHeader) => {
  return await commonApi("GET", `${serverUrl}/todos/dashboard`, {}, reqHeader);
};

export const getUsersApi = async (reqHeader) => {
  return await commonApi("GET", `${serverUrl}/users`, {}, reqHeader);
};
