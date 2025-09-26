function ContactForm() {
  return (
    <div className="flex-1 max-w-xl bg-white p-6 rounded-lg shadow-md">
      <form className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border px-4 py-2 rounded bg-gray-100"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Your Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border px-4 py-2 rounded bg-gray-100"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Your Message</label>
          <textarea
            rows="5"
            placeholder="Enter your message"
            className="w-full border px-4 py-2 rounded bg-gray-100"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
