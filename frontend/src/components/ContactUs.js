import React, { useEffect , useState } from "react"
import './contact.css';
import { useNavigate } from "react-router-dom";

const ContactUs = () => {
    const [pageDetails, setPageDetails] = useState({});
    
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [subject,setSubject] = useState('');
    const [message,setMessage] = useState('');
    const [error,setError] = useState(false);
    
    const [successMsg, setSuccessMsg] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const navigate = useNavigate();

    const addContact = async () => {
        setSuccessMsg("");
        setErrorMsg("");

        if(!name || !email || !subject || !message){
            setError(true);
            return;
        }
        try {
            let result = await fetch("http://localhost:5000/add-contact", {
                method: 'POST',
                body: JSON.stringify({name,email,subject,message}),
                headers:{ 'Content-type':'application/json' }
            });

            if (!result.ok) {
                throw new Error("Failed to submit contact form");
            }

            result = await result.json();
            console.log(result);

            // Show success
            setSuccessMsg("✅ Your message has been sent successfully!");
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
            setError(false);

            setTimeout(() => {
                navigate('/contact-us');
            }, 1000);

        } catch (err) {
            console.error(err);
            setErrorMsg("❌ Something went wrong. Please try again later.");
        }
    }
    useEffect(() => {
        document.title = "Contact Us - 6Valley";
        getPage();
    },[]);

    const getPage = async () => {
        let result = await fetch("http://localhost:5000/pages/contact-us");
        result = await result.json();
        setPageDetails(result);
    }
    return (
        <div>
            {/* Banner Section  */}
            <section className="contact-banner">
                <div className="contact-banner-content">
                    <h1>Contact Us</h1>
                    <p>{pageDetails.desc}</p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="section">
                <div className="section-title">
                    <h2>Get In Touch</h2>
                </div>
                <div className="contact-container">
                    <div className="contact-form">
                        {/* Feedback Messages */}
                        {successMsg && <div className="alert alert-success">{successMsg}</div>}
                        {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

                        <form onSubmit={(e) => { e.preventDefault(); addContact(); }}>
                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input type="text" id="name" name="name" value={name} onChange={(e) => setName(e.target.value)} className="form-control" />
                                {error && !name && <span className="invalid-input">Enter Valid Name</span>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Your Email</label>
                                <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" />
                                {error && !email && <span className="invalid-input">Enter Valid Email</span>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <input type="text" id="subject" name="subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="form-control" />
                                {error && !subject && <span className="invalid-input">Enter Valid Subject</span>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea id="message" name="message" value={message} onChange={(e) => setMessage(e.target.value)} className="form-control"></textarea>
                                {error && !message && <span className="invalid-input">Enter Valid Message</span>}
                            </div>
                            <button type="submit" className="btn-submit">
                                <i className="fas fa-paper-plane"></i> Send Message
                            </button>
                        </form>
                    </div>
                    <div className="contact-image">
                        <img src={`/images/${pageDetails.image}`} alt="Contact Us" />
                    </div>
                </div>
            </section>
        </div>
    )
}
export default ContactUs; 