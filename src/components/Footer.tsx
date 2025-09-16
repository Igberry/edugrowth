import { Link } from "react-router-dom";
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">EduLearn</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Empowering students worldwide with quality online education. 
              Join thousands of learners in their journey to success.
            </p>
            <div className="flex space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <Facebook className="w-4 h-4 text-primary" />
              </div>
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <Twitter className="w-4 h-4 text-primary" />
              </div>
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <Instagram className="w-4 h-4 text-primary" />
              </div>
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                <Linkedin className="w-4 h-4 text-primary" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Home
              </Link>
              <Link to="/courses" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                All Courses
              </Link>
              <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                About Us
              </Link>
              <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Contact
              </Link>
            </nav>
          </div>

          {/* Student Resources */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Student Resources</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/login" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Student Login
              </Link>
              <Link to="/register" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Register Now
              </Link>
              <Link to="/dashboard" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Dashboard
              </Link>
              <div className="text-muted-foreground text-sm cursor-pointer hover:text-primary transition-colors">
                Help & Support
              </div>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-accent" />
                </div>
                <span className="text-muted-foreground text-sm">info@edulearn.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-accent" />
                </div>
                <span className="text-muted-foreground text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-accent" />
                </div>
                <span className="text-muted-foreground text-sm">123 Education Ave, Learning City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm">
              © 2024 EduLearn. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <div className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">
                Privacy Policy
              </div>
              <div className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">
                Terms of Service
              </div>
              <div className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer">
                Cookie Policy
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;