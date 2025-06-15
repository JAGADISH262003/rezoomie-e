
import { Briefcase, Instagram, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Briefcase className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">Rezoomie</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link to="/about" className="text-sm text-muted-foreground hover:text-primary">About</Link>
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-primary">Terms</Link>
            <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link>
          </nav>
          <div className="flex space-x-4">
            <a href="#" className="text-muted-foreground hover:text-primary"><Linkedin size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-primary"><Instagram size={20} /></a>
            <a href="#" className="text-muted-foreground hover:text-primary"><Mail size={20} /></a>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>v1.0.0 — © {new Date().getFullYear()} Rezoomie. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
