import { FaFileExport, FaGithub, FaRocket, FaMagic } from 'react-icons/fa';
import { motion } from 'framer-motion';

function Header() {
  return (
    <header className="glass border-b border-dark-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-6"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl animate-pulse-slow">
                <FaFileExport className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">
                  HTML to PPTX Converter
                </h1>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <FaMagic className="text-accent-400" />
                  Powered by AI-driven conversion engine
                </span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
            <div className="flex items-center space-x-2 px-3 py-1 bg-primary-500/20 rounded-full border border-primary-500/30">
              <FaRocket className="text-primary-400 text-sm" />
              <span className="text-sm text-primary-300 font-medium">Professional Edition</span>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

export default Header;