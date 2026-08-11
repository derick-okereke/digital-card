function Buttons() {
  return (
    <div className="buttons">
      <a href="mailto:okerekederick2@gmail.com" className="email-button">
        <i className="fa-solid fa-envelope" aria-hidden="true"></i>Email
      </a>
      <a
        href="https://www.linkedin.com/in/derick-okereke-50873425a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
        className="linkedin-button"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa-brands fa-linkedin" aria-hidden="true"></i>LinkedIn
      </a>
    </div>
  );
}

export default Buttons;
