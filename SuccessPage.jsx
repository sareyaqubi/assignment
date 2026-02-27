import { Link } from "react-router-dom";

function SuccessPage() {
  return (
    <div className="page success">
      <h2>🎉 Registration Successful!</h2>
      <Link to="/" className="btn">
        Back Home
      </Link>
    </div>
  );
}

export default SuccessPage;
