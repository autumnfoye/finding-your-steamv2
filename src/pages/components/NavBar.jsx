import { Link } from 'react-router-dom';

export default function Navigation() {
  return (
    <>
    <div class="nav">
      <h3>Finding Your Steam!</h3>
      <nav>
        <Link id="homenav" to="/home"><b>Home</b></Link>
        <Link id="aboutnav" to ="/about"><b>About</b></Link>
        <Link id="testnav" to="/test"><b>Test</b></Link>
        {/* <Link to="/about">About Us</Link> */}
      </nav>
    </div>
    </>
  );
}