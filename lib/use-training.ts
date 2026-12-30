"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import {initialState,parseState,STORAGE_KEY,type TrainingState} from "./training";

export function useTraining(){
  const [state,setState]=useState<TrainingState>(initialState);
  const [ready,setReady]=useState(false);
  const [error,setError]=useState("");
  const raw=useRef<string|null>(null);
  const latest=useRef(state);
  const blocked=useRef(true);
  useEffect(()=>{
    try{
      raw.current=localStorage.getItem(STORAGE_KEY);
      latest.current=parseState(raw.current);
      setState(latest.current); blocked.current=false; setReady(true);
    }catch{
      setError("Saved training data could not be read. It has not been replaced. Keep this browser tab and back up the stored record before recovery.");
    }
    const changed=(event:StorageEvent)=>{
      if(event.key===STORAGE_KEY||event.key===null){
        blocked.current=true;setError("Training data changed in another tab. Reload before making further changes.");
      }
    };
    window.addEventListener("storage",changed);
    return ()=>window.removeEventListener("storage",changed);
  },[]);
  const update=useCallback((change:(old:TrainingState)=>TrainingState)=>{
    if(blocked.current)return false;
    try{
      if(localStorage.getItem(STORAGE_KEY)!==raw.current){
        blocked.current=true;setError("Training data changed elsewhere. Reload before continuing.");return false;
      }
      const next=change(latest.current);
      if(next===latest.current)return true;
      const serialized=JSON.stringify(next);
      localStorage.setItem(STORAGE_KEY,serialized);
      raw.current=serialized;latest.current=next;setState(next);setError("");return true;
    }catch{
      setError("Change not saved. Your previous saved work is intact. Free browser storage or copy your text before retrying.");return false;
    }
  },[]);
  return {state,ready,error,update};
}
