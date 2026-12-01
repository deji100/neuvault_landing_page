"use client";
import { Pause, Play, RotateCcw } from "lucide-react";
import MapInterface from "./vault-map/MapInterface";
import { MAP_DURATION, MAP_RATE, PROJECT_TITLE } from "./vault-map/mapProject";
import { useMapTour } from "./vault-map/useMapTour";
import DemoViewer from "./DemoViewer";
import styles from "./CaptureDemo.module.css";
export default function VaultMapDemo(){
 const tour=useMapTour();
 return <section className={styles.section} id="vault-map-demo" ref={tour.sectionRef} aria-labelledby="vault-map-demo-title"><div className={styles.heading}><p className={styles.eyebrow}><span>04</span> VAULT MAP</p><h2 id="vault-map-demo-title">See how it connects.<br/><span>On one canvas.</span></h2><p>Connect files and notes on a desktop canvas. Read them side by side, compare with Nova and share the map.</p></div><DemoViewer label="Vault Map"><div className={styles.demoTop}><span><i className={styles.liveDot}/>{PROJECT_TITLE} · Vault Map</span><span className={styles.demoLabel}>Ideas → Photos → Video → Notes → Nova</span></div><div className={styles.viewport} ref={tour.viewportRef} style={{height:1080*tour.scale}}><div className={`nv-capture-desktop ${styles.canvas}`} ref={tour.canvasRef} style={{transform:`scale(${tour.scale})`}}><MapInterface tour={tour}/></div></div><div className={styles.playback}><button type="button" onClick={()=>tour.time>=MAP_DURATION?tour.seek(0,true):tour.setPlaying(!tour.playing)} aria-label={tour.playing?"Pause Vault Map tour":tour.time>=MAP_DURATION?"Restart Vault Map tour":"Play Vault Map tour"}>{tour.playing?<Pause size={16}/>:<Play size={16}/>}</button><input type="range" aria-label="Vault Map tour progress" min={0} max={MAP_DURATION} step={100} value={tour.time} onChange={e=>tour.seek(Number(e.target.value))}/><span>{Math.floor(tour.time/1000/MAP_RATE).toString().padStart(2,"0")} / {Math.round(MAP_DURATION/1000/MAP_RATE)}s</span><button type="button" onClick={()=>tour.seek(0,true)} aria-label="Replay Vault Map tour"><RotateCcw size={16}/></button></div></DemoViewer></section>;
}
