import React from 'react';
import { Chatbot } from 'supersimpledev';
import Loading from '../assets/loading-spinner.gif'

export function ChatInput({ chatMessages, setChatMessages }) {
    const [message, setMessage] = React.useState('');
  
    function saveInputText(event) {
      setMessage(event.target.value);
    }
  
    async function sendMessage() {
      if (!message.trim()) return; // ignore empty messages
  
      const userMessage = [
        ...chatMessages,
        {
          message: message,
          sender: 'user',
          id: crypto.randomUUID()
        }
      ];
  
      setMessage('');
      setChatMessages(userMessage);
  
      const loadingMessage = {
  message: <img src={Loading} width="50px" />,
  sender: 'robot',
  id: crypto.randomUUID()
  };
  setChatMessages([...userMessage, loadingMessage]);
  
  // Get chatbot response
  const response = await Chatbot.getResponseAsync(message);
  
  // Replace loading with actual response
  setChatMessages([...userMessage, {
  message: response,
  sender: 'robot',
  id: crypto.randomUUID()
  }]);
  }
  
    function handleKeyDown(event) {
      if (event.key === 'Enter') {
        sendMessage();
      }
      if (event.key === 'Escape') {
        setMessage('');
      }
    }
  
    return (
      <>
        <input
          className="input-text"
          placeholder="Enter a message"
          value={message}
          onChange={saveInputText}
          onKeyDown={handleKeyDown}
        />
        <button className="send-btn" onClick={sendMessage}>Send</button>
      </>
    );
  }