import Slideshow from "./Slideshow"

export default function Hero(){
    return(
        <>
            <div className="herodiv">
                <div className="hero-text">
                    <h2>Welcome to the Search!</h2>
                    <p>Are you a girl interested in science, technology, engineering, art, or math?
                         Welcome to Finding Your S.T.E.A.M.! This website was created for young women 
                         such as yourself to find and learn more about you!</p>
                </div>
                <Slideshow />
            </div>
        </>
    )
}