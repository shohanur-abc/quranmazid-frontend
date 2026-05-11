import { useCallback, useReducer } from "react";

type AudioPlayerState = {
  currentTime: number;
  dragging: boolean;
  currentVerseIndex: number;
};

type Action =
  | { type: "set_current_time"; payload: number }
  | { type: "set_dragging"; payload: boolean }
  | { type: "set_current_verse_index"; payload: number }
  | { type: "reset_for_new_audio" };

const initialState: AudioPlayerState = {
  currentTime: 0,
  dragging: false,
  currentVerseIndex: 0,
};

function reducer(state: AudioPlayerState, action: Action): AudioPlayerState {
  switch (action.type) {
    case "set_current_time":
      return { ...state, currentTime: action.payload };
    case "set_dragging":
      return { ...state, dragging: action.payload };
    case "set_current_verse_index":
      return { ...state, currentVerseIndex: action.payload };
    case "reset_for_new_audio":
      return initialState;
    default:
      return state;
  }
}

export function useAudioPlayerState() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const setCurrentTime = useCallback((value: number) => {
    dispatch({ type: "set_current_time", payload: value });
  }, []);

  const setDragging = useCallback((value: boolean) => {
    dispatch({ type: "set_dragging", payload: value });
  }, []);

  const setCurrentVerseIndex = useCallback((value: number) => {
    dispatch({ type: "set_current_verse_index", payload: value });
  }, []);

  const resetForNewAudio = useCallback(() => {
    dispatch({ type: "reset_for_new_audio" });
  }, []);

  return {
    ...state,
    setCurrentTime,
    setDragging,
    setCurrentVerseIndex,
    resetForNewAudio,
  };
}
