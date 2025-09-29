

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3 className="footer-title">Stay Connected</h3>
        <div className="footer-links">
          <a href="#" className="footer-link">Facebook</a>
          <a href="#" className="footer-link">Twitter</a>
          <a href="#" className="footer-link">Instagram</a>
        </div>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} MyBlog. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
