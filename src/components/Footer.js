import React from "react";

function Footer() {
  return (
    <footer>
      <section>
        <h4>Contact</h4>
        <p>123 Main Street, Chicago, IL</p>
        <p>Phone: (312) 555-1234</p>
        <p>Email: info@littlelemon.com</p>
      </section>

      <section>
        <h4>Follow Us</h4>
        <ul>
          <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
          <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
          <li><a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a></li>
        </ul>
      </section>

      <p style={{ marginTop: "1rem" }}>© 2025 Little Lemon. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
  