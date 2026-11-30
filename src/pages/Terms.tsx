const Terms = () => (
  <div className="page-container" style={{ maxWidth: 760, margin: '0 auto', padding: '40px 20px 70px' }}>
    <h1 style={{ marginBottom: 4 }}>Terms of Service</h1>
    <p style={{ opacity: 0.7, marginTop: 0 }}>The Painted Painter. Last updated 30 November 2026.</p>

    <p>
      These terms are the agreement between you and The Painted Painter ("we", "us") for using our website and mobile app. By creating an
      account, asking for a price, booking a painter, or joining as a painter, you agree to them. If you do not agree, please do not use the service.
    </p>

    <h2>What we are</h2>
    <p>
      The Painted Painter is a marketplace. We give customers a price for a painting job and introduce them to independent painting companies.
      We are not a painting contractor, we do not perform or supervise the work, and we are not a party to the painting contract. That contract is
      between the customer and the painter who confirms the job. We provide a standard contract for both sides to review and accept, and we collect the deposit.
    </p>

    <h2>Who can use it</h2>
    <p>
      You must be at least 18 and able to enter into a contract. Customers must own the property or be authorized to have it painted. You agree that the
      information you give us (about you, your property, your business, licenses and insurance) is accurate and kept up to date, and you are responsible for
      activity under your account and for keeping your password safe.
    </p>

    <h2>Prices and estimates</h2>
    <ul>
      <li>Our estimator produces a price from the answers and photos you provide. It is only as accurate as that information. A guaranteed price is guaranteed for the job as you described it.</li>
      <li>If the job turns out to be different from what was described (more surfaces, different conditions, extra repairs, a changed scope), the painter may propose a change to the contract. Nothing changes until the customer accepts it.</li>
      <li>Prices are in US dollars and do not include anything the contract does not list.</li>
    </ul>

    <h2>Booking, deposits and payment</h2>
    <ul>
      <li>A deposit of 10% secures your painter and locks in your price. Deposits are processed by Stripe; we never see or store your card details.</li>
      <li>The remaining balance is paid directly to the painter when the project is completed, as set out in your contract.</li>
      <li>You can cancel a request before a painter confirms it. If the contract is cancelled by agreement and no work was done, the deposit is refunded after we confirm this with the painter. Once work has begun, refunds and adjustments are handled under the contract between you and the painter.</li>
    </ul>

    <h2>Painters</h2>
    <ul>
      <li>Painters are independent businesses, not our employees or agents. They decide how to do the work, and they are responsible for the work, their crews, their tools and materials, and any touch-ups.</li>
      <li>Painters must hold the licenses their state requires, carry insurance, and give us true credentials. We check what painters provide before they can accept jobs, but we do not guarantee any painter's skill, conduct or availability.</li>
      <li>Joining is free. We charge a platform fee when a painter completes a job through the service. You agree not to move a job we introduced to you off the platform to avoid that fee.</li>
      <li>Painters with a pattern of poor reviews (see our rules for removal on the Support page) are removed from the network, and we may suspend or remove any painter who breaks these terms or the law.</li>
    </ul>

    <h2>Reviews, messages and photos</h2>
    <p>
      Reviews and messages must be honest, respectful and about the job. Do not post anything unlawful, harassing, discriminatory, false or misleading, and do not
      share other people's private information. You can report or block messages on a job. You keep ownership of the photos and content you upload, and you give us permission to use,
      store and display them to run the service, including showing a painter's portfolio and reviews publicly. We may remove content that breaks these terms.
    </p>

    <h2>Acceptable use</h2>
    <p>
      Do not misuse the service: no fake accounts or fake reviews, no attempts to break or probe our systems, no scraping or copying our estimator or data, no using the service for anything unlawful,
      and no contacting customers or painters through the service for anything other than a job.
    </p>

    <h2>Communications</h2>
    <p>
      By signing up you agree that we may send you emails, push notifications and (where you give us a number) messages about your account and jobs, such as offers, dates, reminders and receipts.
      Painting companies that are not yet on the platform may be invited by email to take a particular job; they can unsubscribe at any time.
    </p>

    <h2>Ending your account</h2>
    <p>
      You can delete your account at any time from Settings (see <a href="/delete-account/">how to delete your account</a>). We can suspend or close an account that breaks these terms or puts others at risk.
      Jobs in progress must be finished or cancelled first. Parts of these terms that by their nature should continue (payments owed, disclaimers, limits of liability) survive.
    </p>

    <h2>Disclaimers</h2>
    <p>
      The service is provided "as is" and "as available". We do not promise it will be uninterrupted or error-free, that an estimate will match a painter's final bill for a job that is not as described,
      or that any painter will be suitable for your project. To the fullest extent the law allows, we are not responsible for the quality, timing, safety or legality of work done by painters,
      or for damage, loss or injury arising from that work. Any claims about the work are between you and the painter, and we encourage customers to keep their contract and photos.
    </p>

    <h2>Limit of liability</h2>
    <p>
      To the fullest extent the law allows, our total liability to you for anything arising from the service is limited to the amount of the deposit or fees you paid us for the job in question,
      and we are not liable for indirect, incidental or consequential losses (such as lost profits or lost time). Nothing in these terms limits liability that the law does not allow us to limit.
    </p>

    <h2>Changes</h2>
    <p>
      We may update these terms. The date at the top shows when they last changed. If you keep using the service after an update, you accept the new terms. Changes do not alter a contract already in place between a customer and a painter.
    </p>

    <h2>Governing law and disputes</h2>
    <p>
      These terms are governed by the laws of the State of California, without regard to conflict-of-law rules. Before starting any formal dispute, please contact us so we can try to resolve it informally.
    </p>

    <h2>Contact</h2>
    <p>Questions about these terms: <a href="mailto:contact@thepaintedpainter.com">contact@thepaintedpainter.com</a>. See also our <a href="/privacy">Privacy Policy</a>.</p>
  </div>
);

export default Terms;
