import RobotImage from '../assets/robot.png'; //when importing images we dont use {}
import UserImage from '../assets/image.png';

export function ChatMessage({ message, sender }) {
  return (
    <div className={sender === "robot" ? "robot-div" : "user-div"}>
      {sender === 'robot' && <img src={RobotImage} width="50px" />}
      <span className="message">{message}</span>
      {sender === 'user' && <img src={UserImage} width="50px" />}
    </div>
  );
}