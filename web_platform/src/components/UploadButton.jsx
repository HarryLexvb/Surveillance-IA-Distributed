import axios from 'axios';
import API_BASE from '../apiBase';

const UploadButton = ({ onUpload }) => {
  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (file) {
        const formData = new FormData();
        formData.append('video', file);

        try {
            const response = await axios.post(`${API_BASE}/api/videos/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            alert(response.data.message);
            // La vista previa usa el archivo local; no se descarga nada del servidor.
            onUpload(URL.createObjectURL(file), file.name);
        } catch (error) {
            alert(error.response?.data?.message || 'Error uploading video');
        }
    }
  };


  return (
    <div className="my-3 text-center">
      <input
        type="file"
        accept=".mp4,.mov,.avi"
        style={{ display: 'none' }}
        id="upload-input"
        onChange={handleFileSelect}
      />
      <label htmlFor="upload-input" className="btn btn-primary">
        Upload Video
      </label>
    </div>
  );
};

export default UploadButton;
