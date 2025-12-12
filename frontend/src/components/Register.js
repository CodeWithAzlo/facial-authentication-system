import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import axios from 'axios';
import FormCard from './FormCard';
import './Register.css';

const Register = ({ onSuccess }) => {
  const webcamRef = useRef(null);
  const [username, setUsername] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  const [success, setSuccess] = useState(false);

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImage(imageSrc);
    setShowCamera(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
    };
    if (file) reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !image) {
      setMessage('Username and image are required');
      return;
    }
    try {
      const base64 = image.split(',')[1];
      await axios.post('http://localhost:8000/register', {
        username,
        image: base64,
      });
      setMessage('Registration successful! Please login.');
      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setMessage(err.response?.data?.detail || 'Registration failed');
    }
  };

  return (
    <FormCard>
      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          className="input"
        />
        <div className="actions">
          <button type="button" className="camera-btn" onClick={() => setShowCamera(v => !v)}>
            {showCamera ? 'Close Camera' : 'Open Camera'}
          </button>
          <input type="file" accept="image/*" onChange={handleFileChange} className="file-input" />
        </div>
        {showCamera && (
          <div className="webcam-container">
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              width={260}
              height={200}
              className="webcam"
            />
            <button type="button" className="capture-btn" onClick={capture}>Capture</button>
          </div>
        )}
        {image && <img src={image} alt="preview" className="preview" />}
        <button type="submit" className="submit-btn">Register</button>
      </form>
      {message && <p className={success ? 'message success' : 'message'}>{message}</p>}
    </FormCard>
  );
};

export default Register; 