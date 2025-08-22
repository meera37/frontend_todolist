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