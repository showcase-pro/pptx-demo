import { useState, useEffect } from 'react';
import { FaPlus, FaTrash, FaImage, FaPalette, FaLayerGroup } from 'react-icons/fa';
import { motion } from 'framer-motion';

const LAYOUT_OPTIONS = [
  { value: 'title', label: 'Title Slide', icon: '📄' },
  { value: 'titleContent', label: 'Title and Content', icon: '📝' },
  { value: 'twoColumn', label: 'Two Column', icon: '📊' },
  { value: 'comparison', label: 'Comparison', icon: '⚖️' },
  { value: 'imageWithText', label: 'Image with Text', icon: '🖼️' }
];

function SlideEditor({ slide, onUpdate }) {
  const [localSlide, setLocalSlide] = useState(slide);

  useEffect(() => {
    setLocalSlide(slide);
  }, [slide]);

  const handleChange = (field, value) => {
    const updatedSlide = { ...localSlide, [field]: value };
    setLocalSlide(updatedSlide);
    onUpdate(updatedSlide);
  };

  const handleBulletChange = (index, value) => {
    const newBullets = [...(localSlide.bullets || [])];
    if (typeof newBullets[index] === 'string') {
      newBullets[index] = value;
    } else {
      newBullets[index] = { ...newBullets[index], text: value };
    }
    handleChange('bullets', newBullets);
  };

  const addBullet = () => {
    const newBullets = [...(localSlide.bullets || []), { text: '', fontSize: 18 }];
    handleChange('bullets', newBullets);
  };

  const removeBullet = (index) => {
    const newBullets = localSlide.bullets.filter((_, i) => i !== index);
    handleChange('bullets', newBullets);
  };

  const handleTextBlockChange = (index, field, value) => {
    const newTextBlocks = [...(localSlide.textBlocks || [])];
    newTextBlocks[index] = { ...newTextBlocks[index], [field]: value };
    handleChange('textBlocks', newTextBlocks);
  };

  const addTextBlock = () => {
    const newTextBlocks = [...(localSlide.textBlocks || []), { 
      text: '', 
      fontSize: 14,
      x: 0.5,
      y: 2,
      width: 9,
      height: 1
    }];
    handleChange('textBlocks', newTextBlocks);
  };

  const removeTextBlock = (index) => {
    const newTextBlocks = localSlide.textBlocks.filter((_, i) => i !== index);
    handleChange('textBlocks', newTextBlocks);
  };

  const renderLayoutSpecificFields = () => {
    switch (localSlide.layout) {
      case 'title':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div>
              <label className="label-modern">
                Subtitle
              </label>
              <input
                type="text"
                value={localSlide.subtitle || ''}
                onChange={(e) => handleChange('subtitle', e.target.value)}
                className="input-modern"
                placeholder="Enter subtitle"
              />
            </div>
          </motion.div>
        );
      
      case 'twoColumn':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div>
              <label className="label-modern">
                Left Column Content
              </label>
              <textarea
                value={localSlide.leftContent || ''}
                onChange={(e) => handleChange('leftContent', e.target.value)}
                className="input-modern"
                rows="3"
                placeholder="Enter left column content"
              />
            </div>
            <div>
              <label className="label-modern">
                Right Column Content
              </label>
              <textarea
                value={localSlide.rightContent || ''}
                onChange={(e) => handleChange('rightContent', e.target.value)}
                className="input-modern"
                rows="3"
                placeholder="Enter right column content"
              />
            </div>
          </motion.div>
        );
      
      case 'comparison':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label-modern">
                  Left Title
                </label>
                <input
                  type="text"
                  value={localSlide.leftTitle || ''}
                  onChange={(e) => handleChange('leftTitle', e.target.value)}
                  className="input-modern"
                  placeholder="e.g., Pros"
                />
              </div>
              <div>
                <label className="label-modern">
                  Right Title
                </label>
                <input
                  type="text"
                  value={localSlide.rightTitle || ''}
                  onChange={(e) => handleChange('rightTitle', e.target.value)}
                  className="input-modern"
                  placeholder="e.g., Cons"
                />
              </div>
            </div>
          </motion.div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold gradient-text flex items-center gap-2">
          <FaPalette className="text-primary-400" />
          Edit Slide
        </h2>
        <div className="flex items-center gap-2">
          <FaLayerGroup className="text-accent-400" />
          <span className="text-xs text-gray-400">Advanced Editor</span>
        </div>
      </div>
      
      <div className="space-y-6">
        {/* Layout Selection */}
        <div>
          <label className="label-modern flex items-center gap-2">
            <FaLayerGroup className="text-primary-400" />
            Layout
          </label>
          <div className="grid grid-cols-2 gap-2">
            {LAYOUT_OPTIONS.map(option => (
              <button
                key={option.value}
                onClick={() => handleChange('layout', option.value)}
                className={`p-3 rounded-xl border transition-all duration-300 flex items-center gap-2 ${
                  localSlide.layout === option.value
                    ? 'bg-primary-500/20 border-primary-500 text-white'
                    : 'bg-dark-800/30 border-dark-600 text-gray-300 hover:bg-dark-700/40 hover:border-primary-500/50'
                }`}
              >
                <span className="text-lg">{option.icon}</span>
                <span className="text-xs font-medium">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="label-modern">
            Title
          </label>
          <input
            type="text"
            value={localSlide.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            className="input-modern"
            placeholder="Enter slide title"
          />
        </div>

        {/* Layout-specific fields */}
        {renderLayoutSpecificFields()}

        {/* Bullet Points */}
        {(localSlide.layout === 'titleContent' || !localSlide.layout) && (
          <div>
            <label className="label-modern">
              Bullet Points
            </label>
            <div className="space-y-2">
              {(localSlide.bullets || []).map((bullet, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center space-x-2"
                >
                  <span className="text-primary-400">▶</span>
                  <input
                    type="text"
                    value={typeof bullet === 'string' ? bullet : bullet.text}
                    onChange={(e) => handleBulletChange(index, e.target.value)}
                    className="flex-1 input-modern"
                    placeholder="Enter bullet point"
                  />
                  <button
                    onClick={() => removeBullet(index)}
                    className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                  >
                    <FaTrash />
                  </button>
                </motion.div>
              ))}
              <button
                onClick={addBullet}
                className="flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors"
              >
                <FaPlus />
                <span>Add Bullet Point</span>
              </button>
            </div>
          </div>
        )}

        {/* Text Blocks - Only for titleContent layout */}
        {(localSlide.layout === 'titleContent' || !localSlide.layout) && (
          <div>
            <label className="label-modern">
              Text Blocks
            </label>
            <div className="space-y-2">
              {(localSlide.textBlocks || []).map((block, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-dark-800/30 border border-dark-600 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-sm font-medium text-gray-400">
                      Text Block #{index + 1}
                    </span>
                    <button
                      onClick={() => removeTextBlock(index)}
                      className="p-1 text-red-400 hover:bg-red-500/20 rounded transition-colors"
                    >
                      <FaTrash className="text-sm" />
                    </button>
                  </div>
                  <textarea
                    value={block.text}
                    onChange={(e) => handleTextBlockChange(index, 'text', e.target.value)}
                    className="input-modern mb-2"
                    rows="2"
                    placeholder="Enter text"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={block.fontSize || 14}
                      onChange={(e) => handleTextBlockChange(index, 'fontSize', parseInt(e.target.value))}
                      className="input-modern text-sm"
                      placeholder="Font size"
                    />
                    <input
                      type="text"
                      value={block.color || '#333333'}
                      onChange={(e) => handleTextBlockChange(index, 'color', e.target.value)}
                      className="input-modern text-sm"
                      placeholder="Color"
                    />
                  </div>
                </motion.div>
              ))}
              <button
                onClick={addTextBlock}
                className="flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors"
              >
                <FaPlus />
                <span>Add Text Block</span>
              </button>
            </div>
          </div>
        )}

        {/* Image with Text specific fields */}
        {localSlide.layout === 'imageWithText' && (
          <>
            <div>
              <label className="label-modern flex items-center gap-2">
                <FaImage className="text-accent-400" />
                Image URL
              </label>
              <input
                type="text"
                value={localSlide.image?.url || ''}
                onChange={(e) => handleChange('image', { ...localSlide.image, url: e.target.value })}
                className="input-modern"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            
            <div>
              <label className="label-modern">
                Content Text
              </label>
              <textarea
                value={localSlide.text || ''}
                onChange={(e) => handleChange('text', e.target.value)}
                className="input-modern"
                rows="4"
                placeholder="Enter text content for the right side"
              />
            </div>
          </>
        )}
        
        {/* Style Settings */}
        <div>
          <label className="label-modern">Style Settings</label>
          <div className="space-y-3 bg-dark-800/30 border border-dark-600 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">Center Align</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={localSlide.centerAlign || false}
                  onChange={(e) => handleChange('centerAlign', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-dark-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
              </label>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Title Color</label>
                <input
                  type="text"
                  value={localSlide.titleColor || '#2D3748'}
                  onChange={(e) => handleChange('titleColor', e.target.value)}
                  className="input-modern text-sm"
                  placeholder="#2D3748"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Content Color</label>
                <input
                  type="text"
                  value={localSlide.contentColor || '#4A5568'}
                  onChange={(e) => handleChange('contentColor', e.target.value)}
                  className="input-modern text-sm"
                  placeholder="#4A5568"
                />
              </div>
            </div>
            
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Font Family</label>
              <select
                value={localSlide.fontFamily || 'Calibri'}
                onChange={(e) => handleChange('fontFamily', e.target.value)}
                className="input-modern text-sm"
              >
                <option value="Calibri">Calibri</option>
                <option value="Arial">Arial</option>
                <option value="Times New Roman">Times New Roman</option>
                <option value="Georgia">Georgia</option>
                <option value="Verdana">Verdana</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SlideEditor;