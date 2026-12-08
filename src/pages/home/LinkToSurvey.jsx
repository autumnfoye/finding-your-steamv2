import { Link } from "react-router-dom"

export default function HomeSurvey() {
    return(
        <>
            <div class="linktos">
                <h2>Are you ready to find which area you might like? Click the button!</h2>
                <button>
                    <nav>
                        <Link id="buttonslink"to="/test">Try me!</Link>
                    </nav>
                </button>
            </div>
        </>
    )
}