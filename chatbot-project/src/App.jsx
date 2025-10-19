import { useState } from 'react';
import { ChatMessages } from './components/ChatMessages';

import { ChatInput } from './components/ChatInput';

import './App.css'






function App() {
  const [chatMessages, setChatMessages] = useState([
    { message: 'hello chatbot', sender: 'user', id: '1' },
    { message: "Sorry, I didn't quite understand that.", sender: 'robot', id: '2' },
  ]);

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <div className="input-container">
        <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages} />
      </div>
    </div>
  );
}
export default App
