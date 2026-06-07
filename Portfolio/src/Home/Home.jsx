import "./Home.css";
import profile from "./Profile.jpeg";

function Home() {
    return (
        <div id="Home" className="Home">
            <img src={profile} alt="" />

            <div className="content">
                <h1>Hi, I'm Subramanian Ramprakash</h1>
                <h2>AI/ML & Full Stack Developer</h2>

                <p>
                    Passionate about building intelligent systems, modern web
                    applications and solving real-world problems using technology.
                    Let's create impactful AI solutions together!
                </p>


                <button>
                    <a href="#Contact">Get in Touch</a>
                </button>
            </div>
        </div>
    );
}

export default Home;