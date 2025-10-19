import React from 'react';

import { ChatMessage } from './ChatMessage';

export function ChatMessages({ chatMessages }) {
    const html = React.useRef(null);
  
    React.useEffect(() => {
      const containerElem = html.current;
      if (containerElem) {
        containerElem.scrollTop = containerElem.scrollHeight;
      }
    }, [chatMessages]);
  
    return (
      <div ref={html} className="messages-container">
        {chatMessages.map((chat) => (
          <ChatMessage
            key={chat.id}
            message={chat.message}
            sender={chat.sender}
          />
        ))}
      </div>
    );
  }