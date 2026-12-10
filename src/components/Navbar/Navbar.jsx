import "./Navbar.css"

export default function Navbar() {
  return (
    <div>
      <nav>
        <a className="logo" href="Home.jsx">
          <img src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/logo-hostig.png" alt="Logo" />
        </a>

        <ul>
          <li><a href="Home.jsx">Home</a></li>
          <li><a href="About.jsx">About</a></li>
          <li><a href="Contact.jsx">Contact</a></li>
        </ul>
      </nav>
    </div>
  )
}
