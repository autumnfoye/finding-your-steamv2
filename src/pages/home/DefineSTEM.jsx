export default function Define(){
    return (
        <>
        <div class="steamsection">
            {/* id is # | class is . */}
            <h2 id="steamheader">What is S.T.E.A.M.?</h2>
            <p id="littleinfo2">S.T.E.A.M. is the abbreviation of the different fields listed below. Click to learn more!</p>
            <div class="steamcard">
                <div class="science">
                    <details>
                        <summary>S</summary>
                        <p><b>Science</b></p>
                        <p>Do you remember leanring about the environment or how gravity works? That is what science is! This field in STEM focuses on what you might have learned in school like: biology, chemistry, physics, and more.</p>
                    </details>
                </div>
                <div class="tech">
                    <details>
                        <summary>T</summary>
                        <p><b>Technology</b></p>
                        <p>Have you ever used a computer before or wondered how the the wifi connects to your devices? That is technology! It focus on...</p>
                    </details>
                </div>
                <div class="engineer">
                    <details>
                        <summary>E</summary>
                        <p><b>Engineering</b></p>
                        <p>Do you like building something from scratch? Or doing something wih your hands? Engineering might be for you! This field is limitless to what you can do. You are able to combine this with anything you can think of! It stretches from things like energy or bioengineering all the way to fashion.</p>
                    </details>
                </div>
                <div class="art">
                    <details>
                        <summary>A</summary>
                        <p><b>Art</b></p>
                        <p>Are you a creative person? Do you like to paint, draw, or use other resources to make something new? Art is...</p>
                    </details>
                </div>
                <div class="math">
                    <details>
                        <summary>M</summary>
                        <p><b>Math</b></p>
                        <p>Do you like to learn concepts and solve puzzles? Are you good with solving problems with variabls? Math is...</p>
                    </details>
                </div>
            </div>
        </div>
        </>
    )
}