import { Link } from "react-router-dom";
import users from "../data/users";

const Users = () => {
    return (
        <div className="container mt-5">

            <div>
                <h1 className="display-3 text-center text-dark fw-bold mt-5">Techies Directory</h1>
                <p className="lead text-center text-dark fw-bold mb-5">
                    Explore our talented professionals and discover the right expertise for your projects.
                </p>
            </div>

            <div className="row">

                {/* Checking with user's key */}
                {users.map((user) => (
                    <div
                        key={user.id}
                        className="col-lg-4 col-md-6 mb-4"
                    >
                        <div className="card shadow h-100 border-0">

                            <div className="card-body">

                                <h4 className="card-title">
                                    {user.name}
                                </h4>

                                <p className="text-muted">
                                    {user.role}
                                </p>

                                <hr />

                                <p>
                                    <strong>Department:</strong>{" "}
                                    {user.department}
                                </p>

                                <p>
                                    <strong>Experience:</strong>{" "}
                                    {user.experience}
                                </p>

                                <p>
                                    <strong>Location:</strong>{" "}
                                    {user.location}
                                </p>

                                <p>
                                    <strong>Email:</strong>{" "}
                                    {user.email}
                                </p>

                                <p>
                                    <strong>Mobile:</strong>{" "}
                                    {user.phone}
                                </p>

                            </div>

                            {/* Button to go to detailed profile view */}
                            <div className="card-footer bg-white border-0 text-center mb-3">
                                <Link
                                    to={`/users/${user.id}`}
                                    className="btn btn-warning fw-bold"
                                >
                                    View Profile
                                </Link>
                            </div>

                        </div>
                    </div>
                ))}

            </div>

        </div>
    );
};

export default Users;