// clubWeb/src/utils/auth.js
export const getMemberInfo = () => {
  const data = localStorage.getItem("memberInfo");
  return data ? JSON.parse(data) : null;
};

export const isLoggedIn = () => !!localStorage.getItem("memberInfo");

export const logout = () => {
  localStorage.removeItem("memberInfo");
  window.dispatchEvent(new Event("storageUpdate"));
};
