import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import SlideEditor from './components/SlideEditor';
import SlideList from './components/SlideList';
import SlidePreview from './components/SlidePreview';
import ExportControls from './components/ExportControls';
import { sampleSlides } from './data/sampleSlides';

function App() {
  // Clean sample slides on initial load
  const cleanedInitialSlides = sampleSlides.map(slide => {
    if (slide.layout === 'title') {
      const { textBlocks, ...cleanSlide } = slide;
      return cleanSlide;
    }
    return slide;
  });
  
  const [slides, setSlides] = useState(cleanedInitialSlides);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const currentSlide = slides[currentSlideIndex] || null;

  const addSlide = () => {
    const newSlide = {
      id: Date.now(),
      title: 'New Slide',
      layout: 'titleContent',
      bullets: [],
      textBlocks: [],
      image: null,
      masterName: 'MASTER_SLIDE'
    };
    setSlides([...slides, newSlide]);
    setCurrentSlideIndex(slides.length);
  };

  const updateSlide = (updatedSlide) => {
    const newSlides = [...slides];
    newSlides[currentSlideIndex] = updatedSlide;
    setSlides(newSlides);
  };

  const deleteSlide = (index) => {
    if (slides.length <= 1) return;
    
    const newSlides = slides.filter((_, i) => i !== index);
    setSlides(newSlides);
    
    if (currentSlideIndex >= newSlides.length) {
      setCurrentSlideIndex(newSlides.length - 1);
    }
  };

  const duplicateSlide = (index) => {
    const slideToDuplicate = slides[index];
    const duplicatedSlide = {
      ...slideToDuplicate,
      id: Date.now(),
      title: `${slideToDuplicate.title} (Copy)`
    };
    
    const newSlides = [...slides];
    newSlides.splice(index + 1, 0, duplicatedSlide);
    setSlides(newSlides);
    setCurrentSlideIndex(index + 1);
  };

  const moveSlide = (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= slides.length) return;
    
    const newSlides = [...slides];
    const [movedSlide] = newSlides.splice(fromIndex, 1);
    newSlides.splice(toIndex, 0, movedSlide);
    setSlides(newSlides);
    
    if (currentSlideIndex === fromIndex) {
      setCurrentSlideIndex(toIndex);
    }
  };

  const loadSampleSlides = () => {
    // Clean sample slides to ensure no textBlocks in title layouts
    const cleanedSlides = sampleSlides.map(slide => {
      if (slide.layout === 'title') {
        const { textBlocks, ...cleanSlide } = slide;
        return cleanSlide;
      }
      return slide;
    });
    setSlides(cleanedSlides);
    setCurrentSlideIndex(0);
  };

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient"></div>
      
      {/* Floating orbs for depth */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#fff',
            border: '1px solid #334155',
          },
        }}
      />
      <Header />
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="grid grid-cols-12 gap-6">
          {/* Slide List */}
          <div className="col-span-3">
            <SlideList
              slides={slides}
              currentSlideIndex={currentSlideIndex}
              onSelectSlide={setCurrentSlideIndex}
              onAddSlide={addSlide}
              onDeleteSlide={deleteSlide}
              onDuplicateSlide={duplicateSlide}
              onMoveSlide={moveSlide}
              onLoadSample={loadSampleSlides}
            />
          </div>
          
          {/* Main Content Area */}
          <div className="col-span-9">
            <div className="grid grid-cols-2 gap-6">
              {/* Slide Editor */}
              <div className="col-span-1">
                {currentSlide ? (
                  <SlideEditor
                    slide={currentSlide}
                    onUpdate={updateSlide}
                  />
                ) : (
                  <div className="glass-panel p-8 text-center">
                    <div className="mb-4">
                      <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mb-4 animate-pulse-slow">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-gray-400 mb-4">No slide selected</p>
                    <button
                      onClick={addSlide}
                      className="btn btn-primary"
                    >
                      Create First Slide
                    </button>
                  </div>
                )}
              </div>
              
              {/* Slide Preview */}
              <div className="col-span-1">
                <SlidePreview slide={currentSlide} />
              </div>
            </div>
            
            {/* Export Controls */}
            <div className="mt-6">
              <ExportControls slides={slides} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App
