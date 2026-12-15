import CardsSection from "../components/CardsSection/Card";
import HeroSection from "../components/HeroSection/hero";
import Navbar from "../components/Navbar/Navbar";
import SecondSection from "../components/SecondSection/Second";
import LastSection from "../components/LastSection/Last";
import "./Home.css";
import OsSetupSection from "../components/OsSetupSection/Os";
import CustomerOpinions from "../components/CustomerOpinions/Customer";



export default function Home() {
    return (
        <div className="home-page">
            <Navbar />
            <HeroSection />
            <CardsSection />
            <SecondSection />
            <LastSection  />
            <OsSetupSection />
            <CustomerOpinions />
            

        </div>
    )
}
