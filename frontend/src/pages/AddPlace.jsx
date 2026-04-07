import { useNavigate } from "react-router-dom";
import PlaceForm from "../components/PlaceForm.jsx";

export default function AddPlace() {
  const navigate = useNavigate();

  const handleCreated = () => {
    navigate("/places");
  };

  return (
    <section>
      <div className="section-title">Add a new place</div>
      <PlaceForm onCreated={handleCreated} />
    </section>
  );
}
