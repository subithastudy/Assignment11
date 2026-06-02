import { useParams, useNavigate } from "react-router-dom";
import users from "../data/users";

const UserDetail = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const user = users.find(
        (user) => user.id === Number(id)
    );

    if (!user) {
        return (
            // User Not Found Bootstrap Card
            <div className="container vh-100 d-flex justify-content-center align-items-center">
                <div className="card shadow-lg border-0 p-5 text-center">

                    <h1 className="text-danger mb-3">
                        User Not Found
                    </h1>

                    <p className="text-muted">
                        The Techie profile you are looking for does not exist
                        or may have been removed.
                    </p>

                    <button
                        className="btn btn-warning mt-3"
                        onClick={() => navigate("/users")}
                    >
                        Back to Techies
                    </button>

                </div>
            </div>
        );
    }

    return (
        <div className="page">

            <h1>Techie Profile</h1>

            {/* Users detailed profile */}
            <div className="profile-card">

                <h2>{user.name}</h2>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong> {user.role}</p>
                <p><strong>Department:</strong> {user.department}</p>
                <p><strong>Experience:</strong> {user.experience}</p>
                <p><strong>Location:</strong> {user.location}</p>
                <p><strong>Mobile:</strong> {user.phone}</p>

            </div>

            {/* Button to go back to users page */}
            <button
                className="btn btn-warning fw-bold"
                onClick={() => navigate("/users")}
            >
                Go Back
            </button>

        </div>
    );
};

export default UserDetail;