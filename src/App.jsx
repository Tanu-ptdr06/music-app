import { useRef, useState } from 'react';
import './App.css';

function App() {
 
 const backgrounds = [
  "https://images.unsplash.com/photo-1755745360285-0633c972b0fd?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1757005550121-2da021b075f2?q=80&w=385&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1668966549731-d42393bfed7a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1675826725982-e8508781c558?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
];
/*const backgrounds = [
  "https://source.unsplash.com/1920x1080/?nature",
  "https://source.unsplash.com/1920x1080/?music",
  "https://source.unsplash.com/1920x1080/?city"
];*/

  const [bgIndex, setBgIndex] = useState(0);

  const changeBackground = () => {
    setBgIndex((prev) => (prev + 1) % backgrounds.length);
  };
  const musicAPI = [
    {
      songName: 'Chasing',
      songArtist: 'NEFFEX',
      songSrc: '/songs/Chasing - NEFFEX.wav',
      songAvatar: '/images/image1.jpg'
    },
    {
      songName: 'AURORA - Runaway',
      songArtist: 'Aurora Aksnes',
      songSrc: '/songs/public_Assets_songs_AURORA - Runaway (Lyrics) (1).mp3',
      songAvatar: '/images/image4.jpg'
    },
    {
      songName: 'Catch Me If I Fall',
      songArtist: 'TEGNENT',
      songSrc: '/songs/Catch Me If I Fall - NEFFEX (1).mp3',
      songAvatar: '/images/image2.jpg'
    },
    {
      songName: 'Inspired (Clean)',
      songArtist: 'NEFFEX',
      songSrc: '/songs/Inspired (Clean) - NEFFEX.wav',
      songAvatar: '/images/image3.jpg'
    },
    {
      songName: 'Baby Doll (Slowed + Reverb)',
      songArtist: 'Kanika Kapoor',
      songSrc: '/songs/Baby doll [ slowed reverb ] __ meet bros ,Kanika Kapoor __ jr santu.wav',
      
      songAvatar: '/images/image5.jpg'
    },
    {
      songName: 'Soch (Slowed+Reverb)',
      songArtist: 'Hardy Sandhu',
      songSrc: '/songs/SOCH(SlowedReverbed) __ Hardy Sandhu.mp3', 
      songAvatar: '/images/image6.jpg'
    },
    {
      songName: 'Apna Bana Le',
      songArtist: 'Arijit Singh',
      songSrc: '/songs/Apna-Bana-Le-Full-Audio-_-Bhediya-_-Varun-Dhawan_-Kriti-Sanon_-Sachin-Jigar_Arijit-Singh_Amitabh-B.mp3',
      songAvatar: '/images/image7.jpg'
    }
  ];

  const [musicIndex, setMusicIndex] = useState(0);

  const [currentMusicDetails, setCurrentMusicDetails] = useState(musicAPI[0]);
  const [audioProgress, setAudioProgress] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [musicTotalLength, setMusicTotalLength] = useState('00:00');
  const [musicCurrentTime, setMusicCurrentTime] = useState('00:00');
  const [avatarClassIndex, setAvatarClassIndex] = useState(0);

  const currentAudio = useRef();

  // Progress bar
  const handleMusicProgressBar = (e) => {
    setAudioProgress(e.target.value);
    currentAudio.current.currentTime =
      (e.target.value * currentAudio.current.duration) / 100;
  };

  // Avatar switch
  const avatarClass = ['objectFitCover', 'objectFitContain', 'none'];
  const handleAvatar = () => {
    setAvatarClassIndex((prev) => (prev + 1) % avatarClass.length);
  };

  // Play/Pause
  const handleAudioPlay = () => {
    if (currentAudio.current.paused) {
      currentAudio.current.play().catch(err => console.log(err));
      setIsAudioPlaying(true);
    } else {
      currentAudio.current.pause();
      setIsAudioPlaying(false);
    }
  };

  // Next song
  const handleNextSong = () => {
    const nextIndex = (musicIndex + 1) % musicAPI.length;
    updateCurrentMusicDetails(nextIndex);
  };

  // Previous song
  const handlePrevSong = () => {
    const prevIndex = (musicIndex - 1 + musicAPI.length) % musicAPI.length;
    updateCurrentMusicDetails(prevIndex);
  };

  // Update current song
  const updateCurrentMusicDetails = (index) => {
    const musicObject = musicAPI[index];
    setMusicIndex(index);
    setCurrentMusicDetails(musicObject);
    
    // Update src and play after ensuring the audio element is loaded
    currentAudio.current.src = musicObject.songSrc;
    setTimeout(() => {
      currentAudio.current.play().catch(err => console.log(err));
      setIsAudioPlaying(true);
    }, 100);
  };

  // Time update
  const handleAudioUpdate = () => {
    if (!currentAudio.current.duration) return;

    let minutes = Math.floor(currentAudio.current.duration / 60);
    let seconds = Math.floor(currentAudio.current.duration % 60);
    setMusicTotalLength(
      `${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    );

    let currentMin = Math.floor(currentAudio.current.currentTime / 60);
    let currentSec = Math.floor(currentAudio.current.currentTime % 60);
    setMusicCurrentTime(
      `${currentMin < 10 ? `0${currentMin}` : currentMin}:${currentSec < 10 ? `0${currentSec}` : currentSec}`
    );

    const progress = parseInt(
      (currentAudio.current.currentTime / currentAudio.current.duration) * 100
    );
    setAudioProgress(isNaN(progress) ? 0 : progress);
  };

  return (
      <div
    className="backgroundWrapper"
    style={{
          backgroundImage: `url(${backgrounds[bgIndex]})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100vw",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "background-image 0.8s ease-in-out"
    /*backgroundImage: `url(${backgrounds[bgIndex]})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    minWidth: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "background-image 0.8s ease-in-out"*/
    }}
  >
    <div
  className="container"
  style={{
    
    transition: "background 0.8s ease-in-out",
  }}
>
      <audio
        ref={currentAudio}
        src={currentMusicDetails.songSrc}
        onEnded={handleNextSong}
        onTimeUpdate={handleAudioUpdate}
      ></audio>

      <div className="blackScreen"></div>

      <div className="music-Container">
      
        <p className="musicPlayer">Music Player</p>
        <p className="music-Head-Name">{currentMusicDetails.songName}</p>
        <p className="music-Artist-Name">{currentMusicDetails.songArtist}</p>
        <img
          src={currentMusicDetails.songAvatar}
          className={avatarClass[avatarClassIndex]}
          onClick={handleAvatar}
          alt="song Avatar"
          id="songAvatar"
        />

        <div className="musicTimerDiv">
          <p className="musicCurrentTime">{musicCurrentTime}</p>
          <p className="musicTotalLength">{musicTotalLength}</p>
        </div>

        <input
          type="range"
          name="musicProgressBar"
          className="musicProgressBar"
          value={audioProgress}
          onChange={handleMusicProgressBar}
        />

        <div className="musicControlers">
          <i className="fa-solid fa-backward musicControler" onClick={handlePrevSong}></i>
          <i
            className={`fa-solid ${isAudioPlaying ? 'fa-pause-circle' : 'fa-circle-play'} playBtn`}
            onClick={handleAudioPlay}
          ></i>
          <i className="fa-solid fa-forward musicControler" onClick={handleNextSong}></i>
        </div>
        <button onClick={changeBackground} className="bg-btn">
  Change Background
</button>
      </div>

   
    </div>
    </div>
  );
}

export default App;
