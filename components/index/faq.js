import Link from 'next/link'
import MyImage from '../myimage'

// FAQ from Figma ("Use to draft website" > Desktop (Home Page) - 3 > FAQ).
// The design only has the questions; the answers were written by the Animefest team.
const questions = [
    {
        question: "Where can I park?",
        answer: <>
            The closest structure to Price Center is Gilman Parking Structure. Unfortunately, parking on campus
            is not free. Please check our <Link href="/parking"><a>Parking page</a></Link> for more info.
        </>,
    },
    {
        question: "Is Animefest free?",
        answer: <>
            Animefest is free for UCSD affiliates; please make sure to bring your UCSD ID to show at check-in.
            General entry is $10. Cash will not be accepted at the door. You can <a
                href="https://www.eventbrite.com/e/animefest-2027-tickets-1996419493447"
                target="_blank" rel="noopener noreferrer">get tickets on Eventbrite</a>.
        </>,
    },
    {
        question: "Can I bring a cosplay prop to Animefest?",
        answer: <>
            <p>
                Yes, you can bring cosplay props to Animefest! However, due to UCSD guidelines, props that
                resemble weapons aren&apos;t allowed, including bows, replica or toy swords, and firearms
                (airsoft, replica, paintball, BB and Nerf guns). We are currently in the process of checking
                with UCSD to see if any changes can be made!
            </p>
            <p>
                See the <Link href="/rules"><a>Rules</a></Link> for the full cosplay and prop policy.
            </p>
        </>,
    },
    {
        question: "How can I apply to be an artist or vendor?",
        answer: <>
            Unfortunately, applications are currently closed at this time. We generally open artist
            applications and vendor applications during Fall, so please be on the lookout!
        </>,
    },
    {
        question: "I have a suggestion for Animefest!",
        answer: <>
            We&apos;d love to hear it! Please feel free to give us your thoughts on our <a
                href="https://discord.gg/Jja4tsVW8q" target="_blank" rel="noopener noreferrer">Animefest
            Discord server</a>!
        </>,
    },
]

export default function Faq() {
    return (
        <section className="home-section home-faq" id="faq">
            <h2 className="home-heading">FAQ (Frequently Asked Questions)</h2>
            {questions.map((item) => (
                <details key={item.question} className="faq-item">
                    <summary className="faq-question">
                        <span>{item.question}</span>
                        <MyImage src="images/home/faq-arrow.svg" alt="" className="faq-arrow"/>
                    </summary>
                    <div className="faq-answer">{item.answer}</div>
                </details>
            ))}
        </section>
    )
}
