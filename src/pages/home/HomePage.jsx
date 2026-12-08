import Define from "./DefineSTEM"
import Navigation from "../components/NavBar"
import Hero from "./Intro"
import HomeSurvey from "./LinkToSurvey"

export default function Home(){
    return (
        <>
        <Navigation />
        <Hero />
        <Define />
        <HomeSurvey />
        </>
    )
}