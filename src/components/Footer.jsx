const Footer = () => {
  return (
    <>
      <section>
        <div className="footer-bg">
          <div className="container footer-contact">
            <div className="footer-contact-left">
              <div className="footer-contact-left-top">
                <h2>Let's connect</h2>
                <div className="contact-info">
                  <div>
                    <h3>Phone:</h3>
                    <p>+234 9137139186</p>
                  </div>
                  <div>
                    <h3>Email:</h3>
                    <p>olamilekanabdlazeez905@gmail.com</p>
                  </div>
                  <div className="contact-info-address">
                    <h3>Address:</h3>
                    <p>Prospekt Ltd Drazice 138, 51 000 Rijeka Croatia</p>
                  </div>
                </div>
              </div>
              <div className="footer-contact-left-bottom"></div>
            </div>
            <div className="footer-contact-right">
              <h2>We’d love to hear from you</h2>
              <form className="footer-contact-form">
                <div className="name-email">
                  <input type="text" placeholder="Your Name" />
                  <input type="text" placeholder="Email" />
                </div>
                <textarea placeholder="Message"></textarea>
                <div>
                  <button className="footer-contact-form-btn">Submit</button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="contact-container"></div>
        <footer>
          <div className="container footer-contents">
            <h2>Footer</h2>
            <h6></h6>
          </div>
        </footer>
      </section>
    </>
  );
};

export default Footer;
