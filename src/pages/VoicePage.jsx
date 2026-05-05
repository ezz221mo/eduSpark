import { useState } from "react";

import Navbar from "../components/VoicePage/Navbar";
import VoiceHeader from "../components/VoicePage/VoiceHeader";
import MicSection from "../components/VoicePage/MicSection";
import TranscriptBox from "../components/VoicePage/TranscriptBox";
import Suggestions from "../components/VoicePage/Suggestions";
import Footer from "../components/VoicePage/Footer";
import styles from "../assets/css/style.module.css"

export default function VoicePage() {
  const [text, setText] = useState("");
  const [response, setResponse] = useState("");

  return (
    <div dir={styles["rtl"]}>
      <Navbar />

      <div className={styles["container"]}>
        <VoiceHeader />

        <MicSection
          setText={setText}
          setResponse={setResponse}
        />

        <TranscriptBox text={text} response={response} />

        <Suggestions onSelect={setText} />
        <div className={styles["footer-note"]}>
            يمكنك التكرار أو الإيقاف في أي وقت. خذ وقتك!
        </div>
      </div>

      <Footer />
    </div>
  );
}