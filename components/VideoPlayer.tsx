"use client";

import { useState, useRef } from "react";
import Image from "next/image";

interface VideoPlayerProps {
    src: string;
    title: string;
    thumbnail?: string;
    rotateVertical?: boolean;
}

export default function VideoPlayer({ src, title, thumbnail, rotateVertical = false }: VideoPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
                setIsPlaying(false);
            } else {
                videoRef.current.play();
                setIsPlaying(true);
            }
        }
    };

    return (
        <div className="relative w-full h-full cursor-pointer" onClick={togglePlay}>
            {/* Thumbnail Image - shown when not playing */}
            {!isPlaying && thumbnail && (
                <div className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden">
                    {rotateVertical ? (
                        <div
                            style={{
                                transform: 'rotate(-90deg)',
                                width: '177.78%',
                                height: '177.78%',
                                position: 'relative',
                            }}
                        >
                            <Image
                                src={thumbnail}
                                alt={title}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    ) : (
                        <Image
                            src={thumbnail}
                            alt={title}
                            fill
                            className="object-cover"
                            priority
                        />
                    )}
                </div>
            )}

            {/* Video Element - shown when playing */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden">
                {rotateVertical ? (
                    <video
                        ref={videoRef}
                        src={src}
                        loop
                        playsInline
                        className={`object-cover ${!isPlaying ? 'opacity-0' : 'opacity-100'}`}
                        style={{
                            transform: 'rotate(270deg)',
                            width: '177.78%',
                            height: '177.78%',
                            position: 'absolute',
                        }}
                    />
                ) : (
                    <video
                        ref={videoRef}
                        src={src}
                        loop
                        playsInline
                        className={`object-cover ${!isPlaying ? 'opacity-0' : 'opacity-100'}`}
                        style={{
                            width: '100%',
                            height: '100%',
                        }}
                    />
                )}
            </div>

            {/* Play/Pause Button Overlay */}
            {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity z-10">
                    <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all transform hover:scale-110">
                        <svg
                            className="w-8 h-8 text-black ml-1"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </div>
                </div>
            )}
        </div>
    );
}
