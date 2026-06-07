import React from 'react'

const Footer = () => {
  return (
    <footer className="section-p1">
                <div className="col">
                    <img className="logo" src="/img/logo.png" alt="" />
                    <h4>Contact</h4>

                    <p style={{ color: "#493b3b" }}>
                        <strong>Address:</strong>
                        Knowledge marine institute of college production Nambia
                    </p>

                    <p style={{ color: "#493b3b" }}>
                        <strong>Phone:</strong>
                        +22 1485912336
                    </p>

                    <p style={{ color: "#493b3b" }}>
                        <strong>Hours:</strong>
                        8:00-18:00hours ,Monday-Saturaday
                    </p>

                    <div className="follow">
                        <h4>Follow us</h4>
                        <div className="icon">
                            <i className="fab fa-facebook-f"></i>
                            <i className="fab fa-instagram"></i>
                            <i className="fab fa-pinterest-p"></i>
                            <i className="fab fa-twitter"></i>
                            <i className="fab fa-youtube"></i>
                            <i className="fab fa-spotify"></i>
                        </div>
                    </div>
                </div>

                <div className="col">
                    <h4>About</h4>
                    <a href="#">About us</a>
                    <a href="#">Delivery information</a>
                    <a href="#">Privacy policy</a>
                    <a href="#">Terms and Conditions</a>
                    <a href="#">Contact us</a>
                </div>

                <div className="col">
                    <h4>My account</h4>
                    <a href="#">Sign In</a>
                    <a href="#">View Cart</a>
                    <a href="#">My wishlist</a>
                    <a href="#">Track my Order</a>
                    <a href="#">Help</a>
                </div>

                <div className="col install">
                    <h4>Install App</h4>
                    <p>From App store or Google play</p>

                    <div className="row">
                        <img src="/img/pay/app.jpg" alt="" />
                        <img src="/img/pay/play.jpg" alt="" />
                    </div>

                    <p>Secure payment Gateways</p>
                    <img src="/img/pay/pay.png" alt="" />
                </div>

                <div className="copyright">
                    <p>&nbsp;Tech project Ecommerce one</p>
                </div>
            </footer>

  )
}

export default Footer