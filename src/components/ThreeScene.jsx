import React, {useRef} from "react";
import * as THREE from "three";
import "./ThreeScene.css";

export default function ThreeScene(){
    const divRef = useRef(null);
    useEffect(()=>{
        const mount = divRef.current;
        const scene = new THREE.Scene();
        
    })
    return(
        <div ref={divRef} className="designContainer"></div>
    )
}