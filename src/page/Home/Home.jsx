import { useState, useEffect } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";


function Home() {

  const navigate = useNavigate();

  const [showPopup, setShowPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");

  useEffect(() => {

    const redirectPlan = localStorage.getItem("redirectPlan");

    if (redirectPlan) {

      setShowPopup(true);
      setSelectedPlan(redirectPlan);

      localStorage.setItem("selectedPlan", redirectPlan);
      localStorage.removeItem("redirectPlan");

    }

  }, []);

  const handleSubscribe = (plan) => {

    const user = localStorage.getItem("user");

    if (!user) {

      localStorage.setItem("redirectPlan", plan);
      navigate("/login");

    } else {

      setSelectedPlan(plan);
      localStorage.setItem("selectedPlan", plan);

    }

  };

  return (
    <div className="home">

      <section className="hero">
        <h1>Welcome to Spotify</h1>
        <p>Millions of songs. No credit card needed.</p>

        <button onClick={() => setShowPopup(true)}>
          Get Premium
        </button>
      </section>

      {showPopup && (
        <div className="popup-overlay">

          <div className="popup-box">

            <h2>Choose Your Premium Plan</h2>

            <div className="premium-cards">

              <div className="premium-card">
                <h3>Mini</h3>
                <p className="price">₹7 / day</p>

                {selectedPlan === "mini" && <p>✔ Selected</p>}

                <button
                  className="subscribe"
                  onClick={() => handleSubscribe("mini")}
                >
                  Subscribe
                </button>
              </div>

              <div className="premium-card">
                <h3>Individual</h3>
                <p className="price">₹119 / month</p>

                {selectedPlan === "individual" && <p>✔ Selected</p>}

                <button
                  className="subscribe"
                  onClick={() => handleSubscribe("individual")}
                >
                  Subscribe
                </button>
              </div>

              <div className="premium-card">
                <h3>Family</h3>
                <p className="price">₹179 / month</p>

                {selectedPlan === "family" && <p>✔ Selected</p>}

                <button
                  className="subscribe"
                  onClick={() => handleSubscribe("family")}
                >
                  Subscribe
                </button>
              </div>

            </div>

            <button
              className="close-popup"
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>

          </div>

        </div>
      )}





      {/* TRENDING SECTION */}
      <section className="section">
        <h2>Categories</h2>

        <div className="cards">
          <div className="card" onClick={() => navigate("/category/love")}>
            <h4>Vibee Songs ❤️</h4>
          </div>

          <div className="card" onClick={() => navigate("/category/sad")}>
            <h4>Feel Songs 😢</h4>
          </div>

          <div className="card" onClick={() => navigate("/category/motivation")}>
            <h4>Motivation 💪</h4>
          </div>

          <div className="card" onClick={() => navigate("/category/old")}>
            <h4>Old Songs 🎶</h4>
          </div>
        </div>
      </section>


    </div>
  );
}

export default Home;
