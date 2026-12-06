import { ExternalLink, LifeBuoy, Phone } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const emergencyContacts = [
  { value: "119", label: "Police emergency", href: "tel:119" },
  { value: "1990", label: "Suwa Seriya ambulance", href: "tel:1990" },
  { value: "1929", label: "Childline (NCPA)", href: "tel:1929" },
  { value: "1333", label: "CCCline mental health", href: "tel:1333" },
];

const linkGroups = [
  {
    title: "Talk to someone",
    links: [
      {
        label: "CCCline 1333 — free, 24/7 support",
        href: "https://1333.lk/",
      },
      {
        label: "Sumithrayo — 011 269 6666",
        href: "https://sumithrayo.org/",
      },
      {
        label: "Shanthi Maargam — 071 763 9898",
        href: "https://shanthimaargam.org/",
      },
      {
        label: "National Mental Health Helpline — 1926",
        href: "https://nimh.health.gov.lk/en/1926-national-mental-health-helpline",
      },
    ],
  },
  {
    title: "Report online harm",
    links: [
      {
        label: "CERT — hotline 101",
        href: "https://cert.gov.lk/report_incident",
      },
      {
        label: "Police CCID — 011 230 0756",
        href: "https://www.police.lk/",
      },
      {
        label: "Hithawathi — 011 421 6062",
        href: "https://hithawathi.lk/",
      },
      {
        label: "Childline (NCPA) — 1929",
        href: "https://childprotection.gov.lk/en",
      },
    ],
  },
  {
    title: "Check a story",
    links: [
      {
        label: "FactCheck.lk",
        href: "https://factcheck.lk/",
      },
      {
        label: "Hithawathi — real online cases",
        href: "https://hithawathi.lk/help-centre/",
      },
      {
        label: "CERT — safety alerts",
        href: "https://cert.gov.lk/",
      },
    ],
  },
];

const sources = [
  {
    value: "5.5 billion",
    text: "people used the internet in 2024 — about 68% of the world.",
    source: "ITU, Facts and Figures 2024",
    href: "https://www.itu.int/itu-d/reports/statistics/2024/11/10/ff24-internet-use/",
  },
  {
    value: "8h 39m",
    text: "average daily screen media use by US teens aged 13–18, not including schoolwork.",
    source: "Common Sense Media, 2021",
    href: "https://about.commonsensemedia.org/research/reports/common-sense-census-media-use-tweens-and-teens-2021",
  },
  {
    value: "46%",
    text: "of US teens aged 13–17 said they had been cyberbullied in some way.",
    source: "Pew Research Center, 2022",
    href: "https://www.pewresearch.org/internet/2022/12/15/teens-and-cyberbullying-2022/",
  },
  {
    value: "6×",
    text: "faster: false news spread about six times faster than true news on Twitter, 2006–2017.",
    source: "Vosoughi, Roy & Aral, Science, 2018",
    href: "https://www.science.org/doi/10.1126/science.aap9559",
  },
];

export default function Resources() {
  useDocumentTitle("Resources — MIRROR");

  return (
    <>
      <PageHead
        index="06"
        label="Resources"
        title={
          <>
            A library you can <em>trust.</em>
          </>
        }
        lede="Support services and contacts, fact-checking starting points, and the sources behind the numbers on this site."
        meta="Support contacts · sources"
        image="/images/resources-books.jpg"
        imageAlt="Books on shelves in a library."
      />

      <section className="section section--tight">
        <div className="container resources">
          <div className="callout callout--warn resources__help">
            <p className="callout__title">
              <LifeBuoy size={14} aria-hidden="true" />
              If you need help now
            </p>
            <p>
              Call 119 for the police or 1990 for an ambulance. For child safety,
              call 1929. For mental health support, call 1333 or
              1926. If someone is bullying you online, tell a trusted adult. You
              do not have to deal with it alone.
            </p>
          </div>

          <section className="resource-section resource-section--contacts">
            <h2 className="resource-section__title">Emergency numbers</h2>
            <p className="resource-section__lede">
              Tap a number to call.
            </p>
            <div className="contact-strip">
              {emergencyContacts.map((contact) => (
                <a className="contact-card" href={contact.href} key={contact.value}>
                  <span className="contact-card__value">{contact.value}</span>
                  <span className="contact-card__label">{contact.label}</span>
                  <span className="contact-card__icon" aria-hidden="true">
                    <Phone size={13} />
                  </span>
                </a>
              ))}
            </div>
          </section>

          <div className="link-groups">
            {linkGroups.map((group) => (
              <section className="link-group" key={group.title}>
                <h2 className="link-group__title">{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {link.label}
                        <ExternalLink size={13} aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section className="resource-section" id="sources">
            <h2 className="resource-section__title">Sources</h2>
            <p className="resource-section__lede">
              These are the original reports behind the numbers used on the home
              page.
            </p>
            <ul className="source-list">
              {sources.map((item) => (
                <li key={item.source}>
                  <span className="source-list__value">{item.value}</span>
                  <span className="source-list__text">{item.text}</span>
                  <a
                    className="source-list__link"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {item.source}
                    <ExternalLink size={11} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </>
  );
}
