import Link from 'next/link'
import MyImage from '../myimage'

// Footer from Figma ("Use to draft website" > Desktop (Home Page) - 3 > Footer)
const socials = [
    {name: "Email", icon: "images/footer/gmail.svg", url: "mailto:ucsdanimeclub@gmail.com", height: 24},
    {name: "Discord", icon: "images/footer/discord.svg", url: "https://discord.gg/Jja4tsVW8q"},
    {name: "YouTube", icon: "images/footer/youtube.svg", url: "https://www.youtube.com/channel/UC5GqPKHSGDl18dKxpwn0juw"},
    {name: "X (Twitter)", icon: "images/footer/twitter.svg", url: "https://twitter.com/animeclubatucsd"},
    {name: "Facebook", icon: "images/footer/facebook.svg", url: "https://www.facebook.com/groups/ucsdanimeclub/"},
    {name: "Instagram", icon: "images/footer/instagram.svg", url: "https://www.instagram.com/animeclubatucsd/"},
    {name: "TikTok", icon: "images/footer/tiktok.svg", url: "https://www.tiktok.com/@animeclubatucsd"},
]

const links = [
    {label: "Main Website", href: "https://ucsd.moe/", external: true},
    {label: "Parking Info", href: "/parking"},
    {label: "Rules", href: "/rules"},
    {label: "Sponsors", href: "/#sponsors"},
]

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-icons">
                {socials.map((social) => (
                    <a key={social.name} href={social.url} className="footer-icon" aria-label={social.name}
                       {...(social.url.startsWith("http") && {target: "_blank", rel: "noopener noreferrer"})}>
                        <MyImage src={social.icon} alt="" width={32} height={social.height || 32}/>
                    </a>
                ))}
            </div>
            <nav className="footer-links" aria-label="Footer">
                {links.map((link) => link.external
                    ? <a key={link.label} href={link.href} className="footer-link"
                         target="_blank" rel="noopener noreferrer">{link.label}</a>
                    : <Link key={link.label} href={link.href}><a className="footer-link">{link.label}</a></Link>
                )}
            </nav>
            <div className="footer-logo">
                <MyImage src="images/home/ame_white_long.png" alt="Anime & Manga Enthusiasts at UC San Diego"/>
            </div>
            <p className="footer-copyright">
                &copy; 2026 Anime &amp; Manga Enthusiasts at UC San Diego. All assets belong to their respective owners.
            </p>
        </footer>
    )
}
