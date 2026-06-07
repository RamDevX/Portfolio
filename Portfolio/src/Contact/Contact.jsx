import "./Contact.css";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {

    const form = useRef();

    const [success, setSuccess] = useState(false);

    const sendEmail = (e) => {

        e.preventDefault();

        emailjs.sendForm(
            "service_rhua745",
            "template_0itzi9x",
            form.current,
            {
                publicKey: "ekdcwjnHZztvfWlp8",
            }
        )
            .then(
                () => {

                    setSuccess(true);

                    setTimeout(() => {
                        setSuccess(false);
                    }, 3000);

                },
                (error) => {
                    console.log("FAILED...", error.text);
                    alert("Failed to send message");
                }
            );

        e.target.reset();
    };

    return (

        <div id="Contact" className="contact">

            <h1>Contact Me</h1>

            <p>
                Interested in collaborating?
                Feel free to reach out.
            </p>

            <form
                ref={form}
                onSubmit={sendEmail}
                className="contact_form"
            >

                <input
                    type="text"
                    name="user_name"
                    placeholder="Enter your name"
                    required
                />

                <input
                    type="email"
                    name="user_email"
                    placeholder="Enter your email"
                    required
                />

                <textarea
                    name="message"
                    placeholder="Enter your message"
                    rows="6"
                    required
                ></textarea>

                <button type="submit">
                    Send Message
                </button>

            </form>

            {
                success && (
                    <div className="success_message">
                        Message Sent Successfully!
                    </div>
                )
            }

        </div>
    );
}

export default Contact;