import { useNavigate } from "react-router-dom";
export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div>
      404 <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}
