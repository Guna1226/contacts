import ContactForm from "./components/ContactForm";
import ContactInfo from "./components/ContactInfo";

function App() {
  return (
    <div className="min-h-screen bg-gray-200 text-gray-800">
      {/* Navbar */}
      <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <div className="font-bold text-xl text-blue-600">Connect</div>
        <nav className="space-x-6 hidden md:flex">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">About</a>
          <a href="#" className="hover:text-blue-600">Services</a>
          <a href="#" className="hover:text-blue-600">Portfolio</a>
          <a href="#" className="text-blue-600 font-medium">Contact</a>
        </nav>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Get Started</button>
      </header>

      {/* Contact Section */}
      <main className="px-6 py-12 justify-between md:flex gap-10">
        <ContactInfo />
        <ContactForm />
      </main>

      {/* Footer */}
      <footer className="bg-gray-200 px-6 py-4 flex justify-between items-center text-sm">
        <p>© 2024 Connect. All rights reserved.</p>
        <div className="space-x-4">
          <a href="#">🌐</a>
          <a href="#">🐦</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
