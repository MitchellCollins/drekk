"use client"

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const textareaRef = useRef(null);
  const [text, setText] = useState("");

  const cols = 100;
  const rows = 30;

  function handleCommand(e: KeyboardEvent) {
    // Enter Key
    if (e.keyCode === 13) {
      const lines = text.split("\n");
      let command = lines[lines.length - 1]; // Gets last line
      command = command.slice(1, command.length).toLowerCase(); // Removes ">" at the start and transform to lower case

      switch (true) {
        case command.includes("move"):
          console.log("Moved!");
          break;

        default:
          setText((prevText) => prevText + "\nInvalid Command!");
      }
    }
  }

  useEffect(() => {
    if (textareaRef.current === null) return;

    const textarea: HTMLTextAreaElement = textareaRef.current;

    // Adds ">" at the start of new line
    const lastLineIndex = text.lastIndexOf("\n");
    if (lastLineIndex === text.length - 1)
      setText((prevText) => prevText + ">");

    // Moves cursor to end of textarea
    function handleSelectionChange() {
      textarea.selectionStart = textarea.selectionEnd = textarea.value.length;
    }

    textarea.addEventListener("keypress", handleCommand);
    textarea.addEventListener("selectionchange", handleSelectionChange);

    // Cleanup
    return () => {
      // Removes event listener as it is added everytime the text is changed
      textarea.removeEventListener("keypress", handleCommand);
      textarea.removeEventListener("selectionchange", handleSelectionChange);
    }
  }, [text]);
  
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <textarea 
        ref={textareaRef}
        rows={rows} 
        cols={cols} 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        style={{
          resize: "none"
        }}
      />
    </div>
  );
}
