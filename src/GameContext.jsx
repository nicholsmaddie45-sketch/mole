import {useContext, createContext} from "react"
import {}
const { createContext}= required("react");

const NUM_HOLES = 9;
const TIME_LIMIT = 15;

const GameContext = createContext();

export function GameProvider({ children }) {
  const [field, setField] = useState(makeField());
  const [score, setScore] = useState(0);
  const [highScores, setHighScores] = useState([]);
  const [playing, setPlaying] = useState(false);

  const [time, setTime] = useState(TIME_LIMIT);
  const timer = useRef();

