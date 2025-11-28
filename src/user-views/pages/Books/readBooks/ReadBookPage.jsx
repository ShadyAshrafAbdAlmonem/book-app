import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import "./readbookcomponent.css";

export default function ReadBookComponent() {
  const location = useLocation();
  const { book } = location.state || {};
  const [isReading, setIsReading] = useState(false);
  const [speechRate, setSpeechRate] = useState(1);
  const [currentWordIndex, setCurrentWordIndex] = useState(null);
  const [bookWords, setBookWords] = useState([]);
  const synthRef = useRef(null);
  const [speechVolume, setSpeechVolume] = useState(1.0); 
  const [lastPosition, setLastPosition] = useState(0);

  useEffect(() => {
    if (book && book.content) {
      const wordsArray = book.content.split(" ");
      setBookWords(wordsArray);
    }
  }, [book]);

  const handleReadAloud = (startIndex = null) => {
    if (!book || !book.content) return;

    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      if (currentWordIndex !== null) {
        setLastPosition(currentWordIndex);
      }
      return;
    }

    const currentIndex = startIndex !== null ? startIndex : lastPosition;

    const speakWord = () => {
      if (currentIndex >= bookWords.length) {
        window.speechSynthesis.cancel();
        setIsReading(false);
        setLastPosition(0); 
        return;
      }

      const speech = new SpeechSynthesisUtterance(
        bookWords.slice(currentIndex).join(" ")
      );
      speech.lang = "en-US";
      speech.rate = speechRate;
      speech.volume = speechVolume;
      synthRef.current = speech;

      speech.onstart = () => {
        setCurrentWordIndex(currentIndex);
        setIsReading(true);
      };

      speech.onend = () => {
        if (window.speechSynthesis.pending === false && window.speechSynthesis.speaking === false) {
          setLastPosition(bookWords.length); 
          setIsReading(false);
        }
      };

      speech.onboundary = (event) => {
        if (event.name === 'word') {
          const wordIndex = currentIndex + event.charIndex / 
            (bookWords.slice(currentIndex).join(" ").length + 1) * 
            (bookWords.length - currentIndex);
          setLastPosition(Math.floor(wordIndex));
          setCurrentWordIndex(Math.floor(wordIndex));
        }
      };

      window.speechSynthesis.speak(speech);
    };

    window.speechSynthesis.cancel();
    speakWord();
  };

  const handleRateChange = (e) => {
    setSpeechRate(e.target.value);
    if (synthRef.current && isReading) {
      window.speechSynthesis.cancel();
      handleReadAloud(currentWordIndex || 0);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setSpeechVolume(newVolume);
    
    if (isReading && synthRef.current) {
      window.speechSynthesis.cancel();
      handleReadAloud(currentWordIndex || 0);
    }
  };

  const handleWordClick = (index) => {
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      setLastPosition(index);
      setCurrentWordIndex(null);
    } else {
      setLastPosition(index);
      handleReadAloud(index);
    }
  };

  if (!book) {
    return <p>No book selected.</p>;
  }

  return (
    <div className="container">
      <div className="content">
        <h1>{book.name}</h1>
        <img
          src={book.img}
          alt={book.name}
          style={{ width: "200px", height: "300px" }}
        />
        <p className="bookText">
          {bookWords.map((word, index) => (
            <span
              key={index}
              onClick={() => handleWordClick(index)}
              style={{
                backgroundColor:
                  index === currentWordIndex ? "yellow" : "transparent",
                cursor: "pointer",
                display: "inline-block",
                marginRight: "5px",
              }}
            >
              {word}
            </span>
          ))}
        </p>
        <div className="speedControl">
          <label htmlFor="rate">Reading Speed: {speechRate}x</label>
          <input
            type="range"
            id="rate"
            min="0.5"
            max="2"
            step="0.1"
            value={speechRate}
            onChange={handleRateChange}
            className="slider"
          />
        </div>

        <div className="volumeControl">
          <label htmlFor="volume">Reading Volume: {Math.round(speechVolume * 100)}%</label>
          <input
            type="range"
            id="volume"
            min="0"
            max="1"
            step="0.01"
            value={speechVolume}
            onChange={handleVolumeChange}
            className="slider"
          />
        </div>

        <div>
          <button onClick={() => handleReadAloud()} className="button">
            {isReading ? "⏹️ Stop Reading" : "📢 Start Reading Aloud"}
          </button>

          <Link to="/home">
            <button className="button">Go back to Home</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
