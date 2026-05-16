const token = import.meta.env.VITE_ACCESS_TOKEN;

export const headers = {
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
};