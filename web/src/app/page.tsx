"use client";
import { useState, useEffect } from 'react';

export default function Home() {
  const [model, setModel] = useState(null);
  const [image, setImage] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load the COCO-SSD model when component mounts
    const loadModel = async () => {
      try {
        const cocoSsd = await import('@tensorflow-models/coco-ssd');
        await import('@tensorflow/tfjs');
        const loadedModel = await cocoSsd.load();
        setModel(loadedModel);
        console.log('Model loaded successfully');
      } catch (error) {
        console.error('Error loading model:', error);
      }
    };
    loadModel();
  }, []);

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setImage(imageUrl);
    setPredictions([]);

    if (model) {
      setLoading(true);
      try {
        const img = new Image();
        img.onload = async () => {
          const predictions = await model.detect(img);
          setPredictions(predictions);
          setLoading(false);
        };
        img.src = imageUrl;
      } catch (error) {
        console.error('Error detecting objects:', error);
        setLoading(false);
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 min-h-screen bg-white">
      <h1 className="text-2xl font-light mb-1 text-gray-800">buildings.ai demo</h1>
      <p className="text-sm text-gray-400 mb-3">by luke pan</p>
      <p className="text-sm text-gray-500 mb-12 leading-relaxed">
        tensorflow.js + coco-ssd model<br />
        *will implement yolo + ocr in backend for final project (or whatever the team prefers) ~ this is just a demo mvp :)
      </p>
      
      <div className="mb-8">
        <label className="block mb-4 text-sm text-gray-600">
          upload image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="block w-full text-sm text-gray-600 bg-gray-50 rounded-md cursor-pointer p-4"
          disabled={!model}
        />
        {!model && (
          <p className="text-xs text-gray-400 mt-3">loading model...</p>
        )}
      </div>

      {image && (
        <div className="mb-8">
          <img
            src={image}
            alt="uploaded"
            className="w-full h-auto rounded-md"
            style={{ maxHeight: '400px', objectFit: 'contain' }}
          />
        </div>
      )}

      {loading && (
        <p className="text-sm text-gray-500 mb-6">detecting...</p>
      )}

      {predictions.length > 0 && (
        <div>
          <h2 className="text-sm text-gray-600 mb-4">found objects:</h2>
          <div className="space-y-4">
            {predictions.map((prediction, index) => (
              <div
                key={index}
                className="p-4 bg-gray-50 rounded-md"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm font-medium text-gray-800">{prediction.class}</span>
                  <span className="text-xs text-gray-500">
                    {(prediction.score * 100).toFixed(1)}% confidence
                  </span>
                </div>
                <div className="text-xs text-gray-400 font-mono space-y-1">
                  <div>bbox: [{prediction.bbox.map(n => Math.round(n)).join(', ')}]</div>
                  <div>score: {prediction.score.toFixed(4)}</div>
                  <div>area: {Math.round(prediction.bbox[2] * prediction.bbox[3])}px²</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
