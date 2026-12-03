import Link from 'next/link'
import MyImage from '../myimage'

// FAQ from Figma ("Use to draft website" > Desktop (Home Page) - 3 > FAQ).
// The design only has the questions; answers come from the Rules and Parking pages.
const questions = [
    {
        question: "Where can I park?",
        answer: <>
            Parking on UCSD&apos;s campus isn&apos;t free. The closest structure to Price Center is the
            Gilman Parking Structure. Our <Link href="/parking"><a>Parking page</a></Link> explains where
            visitors can park, how to get a permit, and has video guides from the parking structure to
            Price Center.
        </>,
    },
    {
        question: "Is Animefest free?",
        answer: <>
            Animefest is free for UCSD affiliates: just show your UCSD ID at check-in. General entry is $8,
            and you can <a href="https://www.eventbrite.com/e/animefest-2027-tickets-1996419493447"
                           target="_blank" rel="noopener noreferrer">get tickets on Eventbrite</a>.
            We don&apos;t take cash at the door.
        </>,
    },
    {
        question: "Can I bring a cosplay prop to Animefest?",
        answer: <>
            Yes, as long as it&apos;s safe. Our staff will check every prop and mark it with tape at the
            registration table. Props that resemble weapons aren&apos;t allowed, including bows, replica or
            toy swords, and firearms (airsoft, replica, paintball, BB and Nerf guns). See
            the <Link href="/rules"><a>Rules</a></Link> for the full cosplay and prop policy.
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
            We&apos;d love to hear it! Email us at <a href="mailto:ucsdanimeclub@gmail.com">ucsdanimeclub@gmail.com</a> or
            message us on <a href="https://discord.gg/Jja4tsVW8q" target="_blank"
                             rel="noopener noreferrer">Discord</a>.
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
                    <p className="faq-answer">{item.answer}</p>
                </details>
            ))}
        </section>
    )
}
