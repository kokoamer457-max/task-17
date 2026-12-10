import "./Card.css";

const cardsData = [
  {  
 
  id: 1,
  icon: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
    >
      <path d="M0 0h16v16H0z" fill="none" />
      <g fill="currentColor">
        <path d="M8 2a.5.5 0 0 1 .5.5V4a.5.5 0 0 1-1 0V2.5A.5.5 0 0 1 8 2M3.732 3.732a.5.5 0 0 1 .707 0l.915.914a.5.5 0 1 1-.708.708l-.914-.915a.5.5 0 0 1 0-.707M2 8a.5.5 0 0 1 .5-.5h1.586a.5.5 0 0 1 0 1H2.5A.5.5 0 0 1 2 8m9.5 0a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 0 1H12a.5.5 0 0 1-.5-.5m.754-4.246a.39.39 0 0 0-.527-.02L7.547 7.31A.91.91 0 1 0 8.85 8.569l3.434-4.297a.39.39 0 0 0-.029-.518z" />
        <path
          fillRule="evenodd"
          d="M6.664 15.889A8 8 0 1 1 9.336.11a8 8 0 0 1-2.672 15.78zm-4.665-4.283A11.95 11.95 0 0 1 8 10c2.186 0 4.236.585 6.001 1.606a7 7 0 1 0-12.002 0"
        />
      </g>
    </svg>
  ),
  
  title: "Maximum Performance",
  description: "Sample text. Click to select the Text Element.",
  link: "#performance",
},
  {
  id: 2,
  icon: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
    >
      <path d="M0 0h24v24H0z" fill="none" />
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      >
        <path d="M18.709 3.495C16.817 2.554 14.5 2 12 2s-4.816.554-6.709 1.495c-.928.462-1.392.693-1.841 1.419S3 6.342 3 7.748v3.49c0 5.683 4.542 8.842 7.173 10.196c.734.377 1.1.566 1.827.566s1.093-.189 1.827-.566C16.457 20.08 21 16.92 21 11.237V7.748c0-1.406 0-2.108-.45-2.834s-.913-.957-1.841-1.419" />
        <path d="M10 10V8.5a2 2 0 1 1 4 0V10m0 0h-4a1.5 1.5 0 0 0-1.5 1.5V13a1.5 1.5 0 0 0 1.5 1.5h4a1.5 1.5 0 0 0 1.5-1.5v-1.5A1.5 1.5 0 0 0 14 10" />
      </g>
    </svg>
  ),
  title: "Fully Secure Data Centers",
  description: "Sample text. Click to select the Text Element.",
  link: "#security",
  }
  ,
{
  id: 3,
  icon: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 64 64"
      fill="none"
    >
      <path
        d="M12 10h30v34H12V10Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 21h24M12 32h20M27 44v7M17 51h20"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="18" y="15" width="3" height="3" fill="currentColor" />
      <rect x="24" y="15" width="3" height="3" fill="currentColor" />
      <rect x="18" y="26" width="3" height="3" fill="currentColor" />
      <rect x="24" y="26" width="3" height="3" fill="currentColor" />
      <rect x="18" y="37" width="3" height="3" fill="currentColor" />
      <path
        d="M49 23l8 3.5v8.5c0 6.8-4.3 12.2-8 14.5-3.7-2.3-8-7.7-8-14.5v-8.5L49 23Z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M45.5 34.5l2.5 2.5 5-5.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  title: "DDoS Attack Prevention",
  description: "Sample text. Click to select the Text Element.",
  link: "#ddos",
},
 {
  id: 4,
  icon: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
    >
      <path d="M0 0h24v24H0z" fill="none" />
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="square"
        strokeMiterlimit="3.5"
        strokeWidth="1.5"
        d="M6.5 13h11a3.25 3.25 0 0 0 0-6.5A5.5 5.5 0 0 0 7 7a3 3 0 0 0-.5 6Zm5.5 0v2.75m-9 0h18v5.5H3Zm3.75 2.75h.01m5.74 0h5"
      />
    </svg>
  ),
  title: "Get Unmetered Bandwidth",
  description: "Sample text. Click to select the Text Element.",
  link: "#bandwidth",
}
];

function SingleCard({ icon, title, description, link }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
      <a href={link} className="feature-link">
        →
      </a>
    </div>
  );
}

export default function Card() {
  return (
    <section className="hosting-section">
      <div className="hosting-container">
        <h2 className="hosting-title">Pick your perfect web hosting plan</h2>

        <div className="hosting-display">
          {cardsData.map((item) => (
            <SingleCard
              key={item.id}
              icon={item.icon}
              title={item.title}
              description={item.description}
              link={item.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
