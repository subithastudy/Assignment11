import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="container ">

            <h1 className="display-3 text-center text-dark fw-bold mt-5">
                Welcome to Techie Hunt
            </h1>

            <p className="lead text-center text-dark fw-bold mb-5">
                Discover Talent, Connect with People.
            </p>

            <p>
                Techie Hunt is an employee discovery platform designed to help
                organizations quickly find and view employee information.
                Browse through employee's profiles, explore their all skills,
                experience, departments, and contact details from a centralized portal.
            </p>

            <p>
                With Techie Hunt, organizations can quickly identify employees based on
                their roles, skills, experience, and departmental associations. The platform
                provides the detailed employee profiles that include contact information,
                job responsibilities, work experience, and location details, making
                collaboration and communication more seamless within the organization.
            </p>

            <p>
                Built using modern React technologies, Techie Hunt demonstrates efficient
                navigation, dynamic routing, and responsive user interface design. Whether
                you are looking for developer, designer, tester, or project manager,
                Techie Hunt helps you discover the right talent and gain valuable insights
                into your workforce through an intuitive and user-friendly experience.
            </p>

            {/* Bootstrap card */}
            <div className="container mt-5">
                <div className="card shadow-lg border-0 mx-auto" style={{ maxWidth: "700px" }}>

                    <div className="card-body text-center p-4">

                        <h2 className="card-title mb-3">
                            Why Choose Us?
                        </h2>

                        <p className="card-text text-muted">
                            We provide a simple and efficient way to manage employee
                            information while demonstrating modern React development
                            practices. Our platform offers easy navigation, detailed
                            employee profiles, and a seamless user experience to help
                            organizations discover and connect with talent effectively.
                        </p>

                    </div>

                </div>
            </div>

            {/* Buttons to navigate to About and Users Page */}
            <div className="d-flex justify-content-center mt-4 gap-3">
                <Link to="/about" className="btn btn-warning px-4 py-2">
                    Explore More
                </Link>
                 <Link to="/users" className="btn btn-warning px-4 py-2">
                    Hunt Techies
                </Link>
            </div>

        </div>
    );
};

export default Home;