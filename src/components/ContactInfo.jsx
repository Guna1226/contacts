function ContactInfo() {
  return (
    <div className="flex-1 max-w-xl mb-10 md:mb-0">
      <h1 className="text-3xl font-bold mb-4">Get in Touch</h1>
      <p className="mb-6 text-gray-600">
        We're here to help and answer any questions you might have. We look forward to hearing from you.
      </p>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <span className="text-xl">📞</span>
          <div>
            <h4 className="font-semibold">Phone</h4>
            <p>+1-555-123-4567</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="text-xl">📧</span>
          <div>
            <h4 className="font-semibold">Email</h4>
            <p>support@connect.com</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="text-xl">📍</span>
          <div>
            <h4 className="font-semibold">Address</h4>
            <p>123 Connect St, Tech City, 12345</p>
          </div>
        </div>

      <div className="mt-6">
  <iframe
    title="Google Map"
    className="rounded-lg w-full sm:w-[700px] h-48"
    loading="lazy"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.0912089739163!2d77.01366827598963!3d11.031783426437862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8578e89a4e04f%3A0x5f10fc5a43b95850!2sTidel%20Park%2C%20Peelamedu%2C%20B.R.%20Puram%20Industrial%20Estate%2C%20Coimbatore%2C%20Tamil%20Nadu%20641014!5e0!3m2!1sen!2sin!4v1758889829626!5m2!1sen!2sin"
  ></iframe>
</div>


      </div>
    </div>
  );
}

export default ContactInfo;
