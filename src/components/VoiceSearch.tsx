
import { useState } from 'react';

interface VoiceSearchProps{
  onSearch: (text: string) => void;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

function VoiceSearch({ onSearch }: VoiceSearchProps) {
  const [isListening, setIsListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      onSearch(text);
    };
    recognition.start();
  };

  return (
    <button 
      onClick={startListening} 
      className={`voice-btn ${isListening ? 'listening' : ''}`}
    >
      🎤 {isListening ? 'استمع...' : 'بحث صوتي'}
    </button>
  );
}

export default VoiceSearch;