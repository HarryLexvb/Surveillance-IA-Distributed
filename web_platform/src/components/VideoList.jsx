import VideoItem from './VideoItem';

const VideoList = ({ uploads, onRightClick }) => {
  const videos = uploads.map((upload, index) => ({
    id: index + 1,
    name: `Video ${index + 1}`,
    url: upload.url,
  }));

  return (
    <div style={{ maxHeight: '500px', overflowY: 'scroll', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
      {videos.length > 0 ? (
        videos.map((video) => (
          <div key={video.url}>
            <VideoItem video={video} onRightClick={onRightClick} />
          </div>
        ))
      ) : (
        <div className="col-12 text-center">
          <p>No hay videos</p>
        </div>
      )}
    </div>
  );
};

export default VideoList;
