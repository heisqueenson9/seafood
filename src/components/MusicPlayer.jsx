import React, { useRef, useState } from 'react';
import { Music2, Pause } from 'lucide-react';
import './MusicPlayer.css';

const musicTracks = Object.entries(
    import.meta.glob('../Images/*.{mp3,MP3,wav,WAV,ogg,OGG,m4a,M4A,aac,AAC,flac,FLAC}', {
        eager: true,
        query: '?url',
        import: 'default',
    })
).map(([, src]) => ({ src }));

const shuffleTracks = (tracks) => {
    const shuffled = [...tracks];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
};

const MusicPlayer = () => {
    const audioRef = useRef(null);
    const queueRef = useRef([]);
    const lastTrackSrcRef = useRef(null);
    const [currentTrack, setCurrentTrack] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackError, setPlaybackError] = useState('');

    const getNextTrack = () => {
        if (queueRef.current.length === 0) {
            queueRef.current = shuffleTracks(musicTracks);
            if (
                queueRef.current.length > 1 &&
                queueRef.current[0].src === lastTrackSrcRef.current
            ) {
                [queueRef.current[0], queueRef.current[1]] = [
                    queueRef.current[1],
                    queueRef.current[0],
                ];
            }
        }

        const [nextTrack, ...remainingTracks] = queueRef.current;
        queueRef.current = remainingTracks;
        lastTrackSrcRef.current = nextTrack.src;
        return nextTrack;
    };

    const playTrack = async (track, loadTrack = true) => {
        const audio = audioRef.current;
        if (!audio) return;

        if (loadTrack) {
            audio.src = track.src;
            audio.load();
            setCurrentTrack(track);
        }

        setPlaybackError('');
        try {
            await audio.play();
            setIsPlaying(true);
        } catch (error) {
            console.error('Background music playback failed:', error);
            setIsPlaying(false);
            setPlaybackError('Could not play music. Please try again.');
        }
    };

    const handleToggle = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
            return;
        }

        if (currentTrack) {
            playTrack(currentTrack, false);
        } else if (musicTracks.length > 0) {
            playTrack(getNextTrack());
        }
    };

    const handleEnded = () => {
        setIsPlaying(false);
        if (musicTracks.length > 0) {
            playTrack(getNextTrack());
        }
    };

    if (musicTracks.length === 0) return null;

    return (
        <div className="music-player">
            <audio ref={audioRef} preload="none" onEnded={handleEnded} />
            <button
                type="button"
                className={`music-player-button${isPlaying ? ' is-playing' : ''}`}
                onClick={handleToggle}
                aria-label={isPlaying ? 'Pause background music' : 'Play shuffled music'}
                title={isPlaying ? 'Pause background music' : 'Play shuffled music'}
                aria-pressed={isPlaying}
            >
                {isPlaying ? <Pause size={18} aria-hidden="true" /> : <Music2 size={18} aria-hidden="true" />}
                <span>{isPlaying ? 'Pause soundtrack' : 'Play site soundtrack'}</span>
            </button>
            {playbackError && <span className="music-player-error" role="status">{playbackError}</span>}
        </div>
    );
};

export default MusicPlayer;
