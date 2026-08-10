// src/components/AudioRecorder.jsx
import React, { useState, useRef } from 'react';

export default function AudioRecorder({ note, onSaveAudio }) {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          if (onSaveAudio) onSaveAudio(reader.result);
        };
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      alert('Microphone access denied or unsupported browser.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '8px 0' }}>
      {!isRecording ? (
        <button type="button" className="btn-secondary" onClick={startRecording}>
          🎙️ Record Audio
        </button>
      ) : (
        <button type="button" className="btn-danger" onClick={stopRecording}>
          ⏹️ Stop Recording
        </button>
      )}

      {note?.audioUrl && (
        <audio controls src={note.audioUrl} style={{ height: '32px' }} />
      )}
    </div>
  );
}