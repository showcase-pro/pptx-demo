import { FaPlus, FaTrash, FaCopy, FaArrowUp, FaArrowDown, FaFileImport } from 'react-icons/fa';
import { motion } from 'framer-motion';

function SlideList({
  slides,
  currentSlideIndex,
  onSelectSlide,
  onAddSlide,
  onDeleteSlide,
  onDuplicateSlide,
  onMoveSlide,
  onLoadSample
}) {
  return (
    <div className="glass-panel p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="gradient-text">Slides</span>
          <span className="text-xs px-2 py-1 bg-primary-500/20 rounded-full text-primary-300">
            {slides.length}
          </span>
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={onLoadSample}
            className="p-2 text-primary-400 hover:text-primary-300 hover:bg-primary-500/20 rounded-lg transition-all duration-300"
            title="Load Sample Slides"
          >
            <FaFileImport />
          </button>
          <button
            onClick={onAddSlide}
            className="p-2 text-accent-400 hover:text-accent-300 hover:bg-accent-500/20 rounded-lg transition-all duration-300"
            title="Add New Slide"
          >
            <FaPlus />
          </button>
        </div>
      </div>
      
      <div className="space-y-2 max-h-[600px] overflow-y-auto">
        {slides.map((slide, index) => (
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            className={`
              slide-card 
              ${index === currentSlideIndex ? 'slide-card-active' : ''}
              group
            `}
            onClick={() => onSelectSlide(index)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold text-gray-500 bg-dark-700/50 px-2 py-0.5 rounded">
                    #{index + 1}
                  </span>
                  <h3 className="font-semibold text-white truncate">
                    {slide.title || 'Untitled Slide'}
                  </h3>
                </div>
                {slide.layout && (
                  <span className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <span className="w-2 h-2 bg-primary-400 rounded-full"></span>
                    {slide.layout}
                  </span>
                )}
              </div>
              
              <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveSlide(index, index - 1);
                  }}
                  className="p-1 text-gray-400 hover:text-primary-400 disabled:opacity-50 transition-colors"
                  disabled={index === 0}
                  title="Move Up"
                >
                  <FaArrowUp className="text-xs" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveSlide(index, index + 1);
                  }}
                  className="p-1 text-gray-400 hover:text-primary-400 disabled:opacity-50 transition-colors"
                  disabled={index === slides.length - 1}
                  title="Move Down"
                >
                  <FaArrowDown className="text-xs" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDuplicateSlide(index);
                  }}
                  className="p-1 text-gray-400 hover:text-blue-400 transition-colors"
                  title="Duplicate"
                >
                  <FaCopy className="text-xs" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSlide(index);
                  }}
                  className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                  disabled={slides.length <= 1}
                  title="Delete"
                >
                  <FaTrash className="text-xs" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {slides.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mb-4 animate-pulse-slow">
            <FaPlus className="text-white text-2xl" />
          </div>
          <p className="text-gray-400 mb-4">No slides yet</p>
          <button
            onClick={onAddSlide}
            className="btn btn-primary"
          >
            Create First Slide
          </button>
        </div>
      )}
    </div>
  );
}

export default SlideList;