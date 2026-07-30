import { Link } from "react-router-dom";
import Icon from "../components/Icon";

export default function NotFound() {
  return (
    <div className="section flex flex-col items-center py-32 text-center">
      <Icon name="leaf" className="h-12 w-12 text-forest-600" />
      <h1 className="mt-4 text-3xl font-semibold text-forest-900">Page not found</h1>
      <p className="mt-2 text-earth-700">This field hasn't been planted yet.</p>
      <Link to="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  );
}
