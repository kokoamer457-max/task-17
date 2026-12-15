import "./customer.css"
import { Icon } from "@iconify/react";


const testimonials = [
  {
    id: 1,
    name: "Stella Larson",
    text: "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",

  },
  {
    id: 2,
    name: "Nick Jhonson",
    text: "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
  },
  {
    id: 3,
    name: "Scott Smith",
    text: "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
  },
];

export default function CustomerOpinions() {
  return (
    <section className="customer-opinions-section">
      <div className="customer-opinions-wrapper">
        <div className="customer-opinions-container">
          <h2 className="customer-opinions-title">What People Say?</h2>

          <div className="customer-opinions-grid">
            {testimonials.map((item) => (
              <div className="opinion-card" key={item.id}>
                {item.showPrev && (
                  <button
                    type="button"
                    className="opinion-arrow opinion-arrow-left"
                    aria-label="Previous opinion"
                  >
                    <Icon icon="mdi:chevron-left" />
                  </button>
                )}

                <p className="opinion-text">{item.text}</p>
                <span className="opinion-author">{item.name}</span>

              </div>
            ))}
          </div>
        </div>

        <div className="customer-opinions-blue-bar" />
      </div>
    </section>
  );
}
