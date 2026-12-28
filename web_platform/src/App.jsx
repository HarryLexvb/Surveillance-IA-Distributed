import { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import UploadButton from './components/UploadButton';
import ScanButton from './components/ScanButton';
import VideoList from './components/VideoList';
import VideoResults from './components/VideoResults';
import axios from 'axios';
import API_BASE from './apiBase';
 
const App = () => {
  const [uploads, setUploads] = useState([]); // Videos subidos: { url, name } para reproducirlos en local
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const [videoData, setVideoData] = useState(null);
  const [containerWidth, setContainerWidth] = useState(500); // default width
  const [scanResults, setScanResults] = useState([]); // Stores scan results from the backend
  const containerRef = useRef(null);
  const resizeRef = useRef(false);

  const [videos, setVideos] = useState([]); // Lista de videos escaneados

  const [finalResults, setFinalResults] = useState([]);

  const [scanning, setScanning] = useState(false); // Para saber si esta en proceso de escaneo

  const fetchVideos = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/videos/videos`);

      if(response.data.videos.length === 0) {
        setVideos([]);
      }
      else {
        setVideos(response.data.videos);
      }
    }
    catch (error) {
      console.error('Error fetching videos:', error);
    }
  };

  const handleVideoUpload = (url, name) => {
    const videoNumber = uploads.length + 1;
    setUploads((previous) => [...previous, { url, name }]);
    alert(`Video uploaded: ${name} as Video ${videoNumber}`);
  };

  const handleRightClick = (video, e) => {
    e.preventDefault();
    setSelectedVideo(video);
    setMenuPosition({ x: e.pageX, y: e.pageY });
    setMenuVisible(true);
  };

  const handleOptionClick = (option) => {
    setMenuVisible(false);
    if (option === 'eliminar') {
      URL.revokeObjectURL(selectedVideo.url);
      setUploads((previous) => previous.filter((upload) => upload.url !== selectedVideo.url));
    } else if (option === 'escanear') {
      setVideoData(`Generated description for ${selectedVideo.name}`);
    } else if (option === 'ver datos') {
      setVideoData(`Specific data for ${selectedVideo.name}`);
    }
  };

  //eslint-disable-next-line
  const handleClickOutside = (e) => {
    if (menuVisible && !containerRef.current.contains(e.target)) {
      setMenuVisible(false);
    }
  };

  const handleMouseDown = (e) => {
    if (e.target === resizeRef.current) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
  };

  const handleMouseMove = (e) => {
    setContainerWidth((prevWidth) => Math.max(200, prevWidth + e.movementX)); // minimum width: 200px
  };

  const handleMouseUp = () => {
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  // La lista se pide al montar y al cambiar el estado del escaneo, no en cada render.
  useEffect(() => {
    fetchVideos();
  }, [scanning]);

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [menuVisible, handleClickOutside]);

  return (
    <div>
      {/* Header Component */}
      <Header />

      {/* Main Content */}
      <div className="container">
        {/* Upload, Scan, Search, Video List */}
        <UploadButton onUpload={handleVideoUpload} />

        <ScanButton 
          onScan={setScanResults} 
          setScanning={setScanning}
          scanning={scanning}
        />

        {/* Targetas */}
        <div className="row" style={{ display: 'flex' }}>

          {/* Video Results Buttons */}
          <div
            style={{
              border: '1px solid #ccc',
              padding: '10px',
              borderRadius: '8px',
              height: '500px',
              overflowY: 'auto',
            }}>

            <h5>Make Your Request</h5>
            <div className="makeRequest">
              {videos.length ? (
                videos.map((videoName, index) => (
                  <div key={index}>
                    <h5>Results for {videoName}</h5>
                    <VideoResults 
                      videoName={videoName}
                      setFinalResults={setFinalResults}
                      scanning={scanning}
                    />
                  </div>
                ))
              ) : (
                <p>No results found</p>
              )}
            </div>
          </div>

          
          {/* Video List: Lado izquierdo con la lista de todos los videos */}
          <div
            ref={containerRef}
            className="video-container"
            style={{
              width: `${containerWidth}px`,
              border: '1px solid #ccc',
              padding: '10px',
              borderRadius: '8px',
              overflowY: 'auto',
              resize: 'horizontal',
            }}
          >
            <VideoList
              uploads={uploads}
              onRightClick={handleRightClick}
            />
            <div
              ref={resizeRef}
              style={{
                width: '5px',
                cursor: 'ew-resize',
                position: 'absolute',
                top: 0,
                right: 0,
                bottom: 0,
              }}
              onMouseDown={handleMouseDown}
            />
          </div>

          {/* Muestra de los resutados */}
          <div
            className="col-md-4"
            style={{ flex: '1 1 auto', overflowY: 'auto' }}
          >
            {/* IA Result */}
            <div
              style={{
                border: '1px solid #ccc',
                padding: '10px',
                borderRadius: '8px',
                height: '500px',
                overflowY: 'auto',
              }}
            >            
              <p>
                {videoData || 'Select a video and scan to view the description'}
              </p>
            </div>

            {/* Search Results */}
            <div
              style={{
                border: '1px solid #ccc',
                padding: '10px',
                borderRadius: '8px',
                marginTop: '10px',
                height: '500px',
                overflowY: 'auto',
              }}
            >
              <h5>Search Results</h5>
                {finalResults.length ? (
                  <ul>
                    {finalResults.map((item, index) => (
                      <li key={index}>{item.video_name}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No results to display</p>
                )}
            </div>

            {/* Scan Results */}
            <div
              style={{
                border: '1px solid #ccc',
                padding: '10px',
                borderRadius: '8px',
                marginTop: '10px',
                height: '500px',
                overflowY: 'auto',
              }}
            >
              <h5>Scan Results</h5>
              {scanResults.length ? (
                scanResults.map((result, index) => (
                  <p key={index}>{result || 'No results found'}</p>
                ))
              ) : (
                <p>No scans yet.</p>
              )}
            </div>
          </div>
        </div>
        {menuVisible && (
          <div
            style={{
              position: 'absolute',
              top: menuPosition.y,
              left: menuPosition.x,
              backgroundColor: 'white',
              border: '1px solid #ccc',
              borderRadius: '4px',
              zIndex: 1000,
              boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
            }}
          >
            <div onClick={() => handleOptionClick('eliminar')} style={menuOptionStyle}>
              Delete
            </div>
            <div onClick={() => handleOptionClick('escanear')} style={menuOptionStyle}>
              Scan
            </div>
            <div onClick={() => handleOptionClick('ver datos')} style={menuOptionStyle}>
              View Data
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const menuOptionStyle = {
  padding: '8px 16px',
  cursor: 'pointer',
};

export default App;
