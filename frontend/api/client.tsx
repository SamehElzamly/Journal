export const API_BASE_URL='http://localhost:5000'
//export  const API_BASE_URL='http://10.10.1.201:8080'
//export  const API_BASE_URL='https://localhost:7273'
  // export  const API_BASE_URL='/api'
  // export  const API_BASE_URL='https://sp.itda.gov.eg:8082/api'
// 
// export function getAuthToken() {
//   if (typeof window === "undefined") return null;
//   return localStorage.getItem("lawoffice_token");
// }

// ======== Custom Error Class =========
export class AuthenticationError extends Error {
  constructor(message:string) {
    super(message);
    this.name = "AuthenticationError";
  }
}
export function handleApiError(error:any, defaultMsg = "Unknown API error") {
  if (error?.status === 401) {
    return new AuthenticationError("Unauthorized - please log in again.");
  }

  if (error?.status >= 400) {
    return new Error(defaultMsg);
  }
  throw defaultMsg
}



export async function apiFetch(path:string, options: { headers?: Record<string, string> } & RequestInit = {}) {

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  try{
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    });
    if (!res.ok) {
      // ممكن تطور هنا لاحقاً
      throw new Error(`API error: ${res.status}`);
    }
    return res.json();
  }
  catch(err){
    console.error("API Fetch Error:", err);
    throw err; // سيب الخطأ يوصل للـ UI
  }
}
// export async function apiUpload(path: string, options: RequestInit = {}) {
//   try{
//     const res = await fetch(`${API_BASE_URL}${path}`, {
//       ...options,
//     });
//     if (!res.ok) {
//       // ممكن تطور هنا لاحقاً
//       throw new Error(`API error: ${res.status}`);
//     }
  
//     return res.json();
//   }
//   catch(err){
//     console.error("API Fetch Error:", err);
//     throw err; // سيب الخطأ يوصل للـ UI
//   }
// }


