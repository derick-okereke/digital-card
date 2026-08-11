import headerImg from "../assets/me.jpg";

function Header() {
  return (
    <header className="header">
      <img src={headerImg} className="header-img" alt="Derick Okereke" />
      <h1 className="name">Derick Okereke</h1>
      <h4 className="role">Software Developer</h4>
    </header>
  );
}

export default Header;
