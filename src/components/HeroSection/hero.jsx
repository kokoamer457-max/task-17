import "./hero.css"

export default function HeroSection() {
  return (
    <div className="hero-section">
        <div className="content">
            <div className="f">
                <p>Don't miss limited-time savings: </p>
                <p className="sec">Savings 20%</p>
            </div>
            <h1>Everything for Your Site to Succeed</h1>
            <div className="free">
                <p>Image From</p>
                <a href="#">FreePik</a>

            </div>
            <div className="b">
                <button>Get Started</button>
                <div className="price">
                    <p>Starts only at</p>
                    <span>$19.99/mo*</span>

                </div>

            </div>

        </div>

        <div className="photo">
            <img src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/website-min.png" alt="Website Image" />

        </div>
    </div>
  )
}
