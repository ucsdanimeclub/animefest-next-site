import Link from 'next/link'
import {Container, Nav, Navbar, NavDropdown} from 'react-bootstrap'
import Sponsor from "./sponsor"
import Sponsors from "../../data/sponsors.json"


export default function Layout({children}) {
    return (
        <>
        <Navbar className="site-nav" variant="dark" expand="lg" sticky="top">
    <Container fluid className="nav-inner">
        <Link href="/" passHref>
            <Navbar.Brand className="display-text logo">
                <span className="logo-accent">A</span>NIME<span className="logo-accent">F</span>EST
            </Navbar.Brand>
        </Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav">
            <Nav navbarScroll className="ms-auto nav-links">
                <Link href='/#layout' passHref><Nav.Link>Home</Nav.Link></Link>
                <NavDropdown title="Programming" id="nav-programming-dropdown">
                    Coming Soon!
                    {/* Temporary way to hide the programming info until everything is confirmed

                    <Link href="/exhibitor" passHref><NavDropdown.Item>Exhibitor Hall</NavDropdown.Item></Link>
                    <NavDropdown.Header>East Ballroom</NavDropdown.Header>
                    <Link href="/performances" passHref><NavDropdown.Item>Performances</NavDropdown.Item></Link>
                    <Link href="/cosplay" passHref><NavDropdown.Item>Cosplay Contest</NavDropdown.Item></Link>
                    <Link href="/raffles" passHref><NavDropdown.Item>Raffles</NavDropdown.Item></Link>
                    <NavDropdown.Header>Price Center Theater</NavDropdown.Header>
                    <Link href="/vapanel" passHref><NavDropdown.Item>VA Panel</NavDropdown.Item></Link>
                    <NavDropdown.Header>College Rooms</NavDropdown.Header>
                    <Link href="/panels" passHref><NavDropdown.Item>Panels</NavDropdown.Item></Link>
                    <Link href="/gameshows" passHref><NavDropdown.Item>Game Shows</NavDropdown.Item></Link>
                    <Link href="/manga" passHref><NavDropdown.Item>Manga Library</NavDropdown.Item></Link>
                    <NavDropdown.Header>Sun God Lounge</NavDropdown.Header>
                    <Link href="/gaming" passHref><NavDropdown.Item>Triton Fighters</NavDropdown.Item></Link>
                    <Link href="/mtg" passHref><NavDropdown.Item>Magic: The Gathering</NavDropdown.Item></Link>
                    */}
                </NavDropdown>
                
                <NavDropdown title="Info" id="nav-info-dropdown">
                    <NavDropdown.Header>Food</NavDropdown.Header>
                    <Link href='/rules' passHref><NavDropdown.Item>Rules</NavDropdown.Item></Link>
                    <NavDropdown.Header>Map and Schedule</NavDropdown.Header>
                    <Link href='/parking' passHref><NavDropdown.Item>Parking</NavDropdown.Item></Link>
                    
                </NavDropdown>
                    
                <Link href='/#sponsors' passHref><Nav.Link>Sponsor</Nav.Link></Link>
                <div className="nav-buttons">
                <a
                href="https://ewaivers.ucsd.edu/AF2027" 
                className="nav-button event-waiver"
                target="_blank"
                rel ="noopener noreferrer"
                >Event<br/>Waiver</a>
                <a
                href = "https://www.eventbrite.com/e/animefest-2027-tickets-1996419493447" 
                className="nav-button ticket-website"
                target="_blank"
                rel ="noopener noreferrer"
                >Get<br/>Tickets</a>
                </div>
            </Nav>
        </Navbar.Collapse>
    </Container>
</Navbar>
            <main>{children}</main>
            <footer className="footer">
                <Container className="text-center">
                    <h5 className="mb-3 text-light">Sponsored By</h5>
                    <Sponsor data={Sponsors}/>
                    <p className="caption-text text-light">&copy; 2026 Anime &amp; Manga Enthusiasts at UC San Diego. All assets belong to their respective owners.</p>
                </Container>
            </footer>
        </>
    )
}
