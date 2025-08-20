import { motion } from 'framer-motion';

function SlidePreview({ slide }) {
  if (!slide) {
    return (
      <div className="glass-panel p-6">
        <h2 className="text-lg font-bold gradient-text mb-4">Preview</h2>
        <div className="slide-preview flex items-center justify-center bg-dark-800/50">
          <p className="text-gray-400">No slide selected</p>
        </div>
      </div>
    );
  }

  const renderSlideContent = () => {
    switch (slide.layout) {
      case 'title':
        return (
          <div className={`flex flex-col justify-center h-full ${slide.centerAlign ? 'items-center text-center' : 'items-start'}`}>
            <h1 className="text-4xl font-bold mb-4" style={{ color: slide.titleColor || '#2D3748' }}>
              {slide.title || 'Untitled'}
            </h1>
            {slide.subtitle && (
              <p className="text-xl" style={{ color: slide.subtitleColor || '#4A5568' }}>
                {slide.subtitle}
              </p>
            )}
            {/* Explicitly do not show textBlocks for title layout */}
          </div>
        );

      case 'twoColumn':
        return (
          <>
            {slide.title && (
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-primary-500 pb-2">
                {slide.title}
              </h2>
            )}
            <div className="grid grid-cols-2 gap-4 flex-1">
              <div className="text-sm">
                <p className="text-gray-700 whitespace-pre-wrap">
                  {slide.leftContent || 'Left column content'}
                </p>
              </div>
              <div className="text-sm">
                <p className="text-gray-700 whitespace-pre-wrap">
                  {slide.rightContent || 'Right column content'}
                </p>
              </div>
            </div>
          </>
        );

      case 'comparison':
        return (
          <>
            {slide.title && (
              <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                {slide.title}
              </h2>
            )}
            <div className="grid grid-cols-2 gap-4 flex-1">
              <div>
                <h3 className="text-lg font-bold text-primary-600 mb-2 text-center">
                  {slide.leftTitle || 'Left Side'}
                </h3>
                <div className="space-y-1">
                  {(slide.leftBullets || []).map((bullet, index) => (
                    <div key={index} className="text-sm text-gray-700 flex items-start">
                      <span className="mr-2">•</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-green-600 mb-2 text-center">
                  {slide.rightTitle || 'Right Side'}
                </h3>
                <div className="space-y-1">
                  {(slide.rightBullets || []).map((bullet, index) => (
                    <div key={index} className="text-sm text-gray-700 flex items-start">
                      <span className="mr-2">•</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        );

      case 'imageWithText':
        return (
          <>
            {slide.title && (
              <h2 className="text-2xl font-bold mb-4 border-b-2 border-primary-500 pb-2" 
                  style={{ color: slide.titleColor || '#2D3748' }}>
                {slide.title}
              </h2>
            )}
            <div className="grid grid-cols-2 gap-4 flex-1">
              <div className="flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
                {slide.image?.url ? (
                  <img 
                    src={slide.image.url} 
                    alt="Slide content"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <p className="text-gray-400">Image placeholder</p>
                )}
              </div>
              <div className="flex items-start">
                <p className="text-sm whitespace-pre-wrap" 
                   style={{ color: slide.contentColor || '#4A5568' }}>
                  {slide.text || 'Text content goes here'}
                </p>
              </div>
            </div>
          </>
        );

      default: // titleContent or default
        return (
          <>
            {slide.title && (
              <h2 className={`text-2xl font-bold mb-4 border-b-2 border-primary-500 pb-2 ${slide.centerAlign ? 'text-center' : ''}`}
                  style={{ color: slide.titleColor || '#2D3748' }}>
                {slide.title}
              </h2>
            )}
            
            {slide.bullets && slide.bullets.length > 0 && (
              <div className="space-y-1 mb-4">
                {slide.bullets.map((bullet, index) => {
                  const bulletText = typeof bullet === 'string' ? bullet : bullet.text;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-gray-700 flex items-start"
                    >
                      <span className="mr-2">•</span>
                      <span>{bulletText}</span>
                    </motion.div>
                  );
                })}
              </div>
            )}
            
            {/* Show textBlocks only for non-title layouts */}
            {slide.layout !== 'title' && slide.textBlocks && slide.textBlocks.length > 0 && (
              <div className="space-y-2">
                {slide.textBlocks.map((block, index) => (
                  <div
                    key={index}
                    className="text-gray-700"
                    style={{
                      fontSize: `${block.fontSize || 14}px`,
                      color: block.color || '#333333',
                      fontWeight: block.bold ? 'bold' : 'normal',
                      fontStyle: block.italic ? 'italic' : 'normal'
                    }}
                  >
                    {block.text}
                  </div>
                ))}
              </div>
            )}
            
            {slide.image?.url && (
              <div className="mt-4">
                <img 
                  src={slide.image.url} 
                  alt="Slide content"
                  className="max-w-full rounded-lg shadow-md"
                />
              </div>
            )}
          </>
        );
    }
  };

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold gradient-text">Preview</h2>
        <span className="text-xs px-3 py-1 bg-accent-500/20 rounded-full text-accent-300 border border-accent-500/30">
          Live Preview
        </span>
      </div>
      <motion.div
        key={slide.id}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="slide-preview"
      >
        <div className="slide-content">
          {renderSlideContent()}
        </div>
      </motion.div>
    </div>
  );
}

export default SlidePreview;