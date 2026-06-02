import { Link } from "react-router-dom";

const About = () => {
    return (
        <div className="page">

            <h1 className="display-3 text-center text-dark fw-bold mt-5">
                About Techie Hunt
            </h1>

            <p className="lead text-center text-dark fw-bold mb-5">
                Connecting organizations with employee information through a modern and efficient platform.
            </p>

            {/* Bootstrap card */}
            <div className="card container shadow-lg border-0 p-4">

                <h4 className="mt-4 fw-bold">We Us A Team</h4>
                <p>
                    Techie Hunt is an intelligent employee discovery platform developed to
                    help organizations efficiently locate and access employee information
                    through a centralized digital directory. The application simplifies the
                    process of finding employees, understanding their professional backgrounds,
                    and identifying the right talent for projects, collaborations, and business
                    initiatives.
                </p>

                <h4 className="mt-4 fw-bold">Our Mission</h4>

                <p>
                    Our mission is to make employee discovery faster, smarter, and more
                    accessible. Techie Hunt enables organizations to build stronger
                    connections between teams by providing instant access to employee
                    profiles, skills, roles, and departmental information.
                </p>

                <h4 className="mt-4 fw-bold">Why Techie Hunt?</h4>

                <p>
                    In modern workplaces, employees are often distributed across multiple
                    departments, locations, and projects. Finding the right person with the
                    required expertise can be time-consuming. Techie Hunt solves this problem
                    by creating a centralized platform where employee information is organized,
                    searchable, and readily available.
                </p>


                <h4 className="mt-4 fw-bold">Benefits to Organizations</h4>

                <p>
                    Techie Hunt improves internal collaboration by helping employees and
                    managers quickly identify the right individuals for specific tasks,
                    projects, and business requirements. By reducing the time spent searching
                    for information, organizations can enhance productivity, communication,
                    and workforce engagement.
                </p>

                <h4 className="mt-4 fw-bold">Our Vision</h4>

                <p>
                    We envision a workplace where employee information is accessible,
                    organized, and actionable. Techie Hunt aims to become a reliable
                    employee discovery solution that empowers organizations to make
                    informed decisions and foster stronger professional connections.
                </p>

            </div>

            {/* Back Home Button */}
            <Link to="/" className="btn btn-warning mt-4">
                Back Home
            </Link>

        </div>

    );
};

export default About;