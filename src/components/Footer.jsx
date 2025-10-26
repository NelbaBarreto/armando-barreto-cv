import React, { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { LanguageContext } from "../context";
import { translations } from "../utils/translations";

const Footer = () => {
  const { language } = useContext(LanguageContext);

  return (
    <footer className="mt-16 mb-8 mx-5">
        <div className="border-t border-gray-800/50 pt-8">
        <div className="flex flex-col items-center space-y-6">
          {/* Social Links */}
          <div className="flex space-x-6">
            <a
              href="https://www.linkedin.com/in/armando-barreto-707728323"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-12 h-12 bg-gray-800/50 rounded-xl border border-gray-700/40 hover:border-primary-500/50 transition-all duration-300 hover:bg-primary-500/10"
            >
              <FontAwesomeIcon icon={faLinkedin} className="text-gray-400 group-hover:text-primary-400 text-xl transition-colors duration-300" />
            </a>
            
            <a
              href="mailto:armandb689@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-12 h-12 bg-gray-800/50 rounded-xl border border-gray-700/40 hover:border-accent-500/50 transition-all duration-300 hover:bg-accent-500/10"
            >
              <FontAwesomeIcon icon={faEnvelope} className="text-gray-400 group-hover:text-accent-400 text-xl transition-colors duration-300" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              {translations[language].developed_by} © {new Date().getFullYear()}
            </p>
            <p className="text-gray-500 text-xs mt-2">
              <a 
                target="_blank" 
                href="https://icons8.com/icon/111522/planet" 
                rel="noreferrer"
                className="hover:text-gray-400 transition-colors duration-300"
              >
                Planet
              </a> icon by <a 
                target="_blank" 
                href="https://icons8.com" 
                rel="noreferrer"
                className="hover:text-gray-400 transition-colors duration-300"
              >
                Icons8
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
