import Navigation from "../components/NavBar"
import pleasework from "../../assets/pleasework.jpg"
export default function Test(){

    return(
        <>
        <Navigation />
        <p>is my mic on?</p>
        <img id="pleaswork" src={pleasework} alt="i need you to work babes"></img>
        </>
    )
}