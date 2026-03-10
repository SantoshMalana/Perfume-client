import React, { useRef, useState } from 'react';

function Hero() {
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef(null);

    const toggleSound = () => {
        setIsMuted(!isMuted);
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
        }
    };

    return (
        <section className="hero">
            <video
                className="hero-video"
                id="HVID"
                ref={videoRef}
                src="https://videos.ctfassets.net/4sg0zck18nfj/5yxBT2hdnMmZzVR9IRDaCr/744379b59a2d7434d6ce7b408ef69bb6/Orpheon-2026_EDT-EDP_Video_1920x1080-16.9_Desktop_Diptyque_opt.mp4#t=0.1"
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="auto"
                poster="/haleem_perfume.png"
            />

            <div className="hero-ov"></div>

            <div className="hero-copy">
                <span className="hero-eye">New Collection — 2026</span>
                <h1 className="hero-h1">The story of an<br /><em>Indian evening</em></h1>
                <div className="hero-acts">
                    <a href="#" className="btn-frame">· Discover the fragrances ·</a>
                    <button className="btn-ghost">Dive into Heritage</button>
                </div>
            </div>

            <button className="hero-snd" id="SBTN" onClick={toggleSound} title="Toggle sound">
                {isMuted ? '🔇' : '🔊'}
            </button>

            <div className="hero-scroll"><div className="scroll-ln"></div>Scroll</div>
        </section>
    );
}

export default Hero;
