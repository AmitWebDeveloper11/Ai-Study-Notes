import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleNavigation = (path) => {
    window.location.href = path;
    closeMobileMenu();
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavigation('/ai-study-notes-generator')}
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-150"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <Icon name="BookOpen" size={20} color="white" strokeWidth={2.5} />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-heading font-semibold text-foreground">
                  AI Study Notes
                </h1>
                <p className="text-xs text-text-secondary font-caption -mt-1">
                  Generator
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Button
              variant="ghost"
              onClick={() => handleNavigation('/ai-study-notes-generator')}
              className="text-sm font-medium text-text-primary hover:text-primary transition-colors duration-150"
            >
              Generate Notes
            </Button>
            <Button
              variant="ghost"
              onClick={() => handleNavigation('/generated-notes-display')}
              className="text-sm font-medium text-text-primary hover:text-primary transition-colors duration-150"
            >
              View Notes
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="text-text-primary hover:text-primary"
              aria-label="Toggle mobile menu"
            >
              <Icon 
                name={isMobileMenuOpen ? "X" : "Menu"} 
                size={24} 
                strokeWidth={2}
              />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
            <div className="px-4 py-3 space-y-1">
              <button
                onClick={() => handleNavigation('/ai-study-notes-generator')}
                className="flex items-center w-full px-3 py-2 text-sm font-medium text-text-primary hover:text-primary hover:bg-muted rounded-md transition-colors duration-150"
              >
                <Icon name="PenTool" size={18} className="mr-3" />
                Generate Notes
              </button>
              <button
                onClick={() => handleNavigation('/generated-notes-display')}
                className="flex items-center w-full px-3 py-2 text-sm font-medium text-text-primary hover:text-primary hover:bg-muted rounded-md transition-colors duration-150"
              >
                <Icon name="FileText" size={18} className="mr-3" />
                View Notes
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;