import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="page">
      <h1>Welcome </h1>
      <Link to="/register" className="btn">
        Go to Register
      </Link>
    </div>
  );
}

export default HomePage;
