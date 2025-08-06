import { Linkedin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400">© 2025 Gaurav Dhikale. All rights reserved.</p>
          </div>
          <div className="flex space-x-6">
            <a 
              href="https://www.linkedin.com/in/gaurav-dhikale" 
              className="text-gray-400 hover:text-secondary transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="mailto:gauravdhikale23@gmail.com" 
              className="text-gray-400 hover:text-secondary transition-colors duration-300"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a 
              href="tel:+919763701142" 
              className="text-gray-400 hover:text-secondary transition-colors duration-300"
            >
              <Phone className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
