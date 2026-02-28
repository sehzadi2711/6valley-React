import React, { useEffect, useState} from "react"
import './about_us.css'

const AboutUs = () => {
    const [pageDetails, setPageDetails] = useState({});
    const [teamDetail, setTeamDeatil] = useState({});
    
    useEffect(() => {
        document.title = "About Us - 6Valley";
        getPage();
        getTeams();
    },[]);
    const getPage = async () => {
        let result = await fetch("http://localhost:5000/pages/about-us");
        result = await result.json();
        setPageDetails(result);
    }
    const getTeams = async () => {
        let result = await fetch("http://localhost:5000/teams");
        result = await result.json();
        setTeamDeatil(result);
    }
    return (
        <div>
            {/* Banner Section  */}
            <section className="about-banner">
                <div className="about-banner-content">
                    <h1>{pageDetails.title}</h1>
                    <p>{pageDetails.desc}</p>
                </div>
            </section>

            {/* About Content Section */}
            <section className="section">
                <div className="about-content">
                    <div className="about-image">
                        <img src={`images/${pageDetails.image}`} alt="About Us" />
                    </div>
                    <div className="about-text">
                        <h2>Our Story</h2>
                        <p>{pageDetails.content_1}</p>
                        <p>{pageDetails.content_2}</p>
                        <p>{pageDetails.content_3}</p>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="section">
                <div className="team">
                    <div className="section-title">
                        <h2>Meet Our Team</h2>
                    </div>
                    <div className="team-grid">
                        { teamDetail.length > 0 && teamDetail.map((item,index) =>
                            <div className="team-member">
                                <div className="member-image">
                                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3" alt="Team Member" />
                                </div>
                                <div className="member-info">
                                    <h3>{item.emp_name}</h3>
                                    <p>{item.emp_position}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}
export default AboutUs; 