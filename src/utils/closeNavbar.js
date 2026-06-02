const closeNavbar = () => {
  const navbar = document.getElementById("navbarNav");

  if (navbar && navbar.classList.contains("show")) {
    document.querySelector(".navbar-toggler").click();
  }
};

export default closeNavbar;