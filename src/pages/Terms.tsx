import { useEffect } from 'react';

// The terms live in ONE place: public/terms/index.html (a static page, so store listings and direct visits get HTTP 200).
// This route only sends anyone who lands here through the app's own navigation to that page.
const Terms = () => {
  useEffect(() => {
    window.location.replace('/terms/');
  }, []);
  return (
    <div className="page-container" style={{ maxWidth: 760, margin: '0 auto', padding: '40px 20px 70px' }}>
      <p>Opening the <a href="/terms/">Terms of Service</a>…</p>
    </div>
  );
};

export default Terms;
