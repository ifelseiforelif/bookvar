import { Navigate, Outlet } from "react-router-dom";
export default function Protected() {
  const isAuth = true;
  if (!isAuth) {
    return (
      <>
        <Navigate to="/login" replace></Navigate>
      </>
    );
  }
  return <Outlet />;
}
