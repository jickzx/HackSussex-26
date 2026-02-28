"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  generatePlaneCard,
  POINTS_PER_CAPTURE,
  RARITY_LABELS,
  RARITY_COLORS,
} from "@/lib/data";
import { addToCollection, addPoints } from "@/lib/store";
import type { PlaneCard } from "@/lib/data";

type CameraStep = "ticket" | "capture" | "result";

export default function CameraPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [step, setStep] = useState<CameraStep>("ticket");
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [showFlash, setShowFlash] = useState(false);
  const [capturedCard, setCapturedCard] = useState<PlaneCard | null>(null);
  const [pointsEarned, setPointsEarned] = useState(0);
  const [scanning, setScanning] = useState(false);

  const startCamera = useCallback(async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraReady(true);
      }
    } catch (err) {
      console.error("Camera error:", err);
      setCameraError(
        "Unable to access camera. Please grant camera permission and try again."
      );
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  }, []);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [startCamera, stopCamera]);

  const handleTicketScan = () => {
    setScanning(true);
    // Simulate ticket validation (1.5s delay)
    setTimeout(() => {
      setScanning(false);
      setStep("capture");
    }, 1500);
  };

  const handleCapture = () => {
    // Flash effect
    setShowFlash(true);
    setTimeout(() => setShowFlash(false), 300);

    // Generate a random plane card
    const card = generatePlaneCard();
    const earned = POINTS_PER_CAPTURE[card.rarity];

    // Save to store
    addToCollection(card);
    addPoints(card);

    setCapturedCard(card);
    setPointsEarned(earned);
    setStep("result");
    stopCamera();
  };

  const handleDone = () => {
    router.push("/collection");
  };

  const handleCaptureAnother = () => {
    setCapturedCard(null);
    setPointsEarned(0);
    setStep("ticket");
    startCamera();
  };

  return (
    <div className="fixed inset-0 bg-black z-40 flex flex-col">
      {/* Camera viewfinder */}
      <div className="relative flex-1 overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          playsInline
          muted
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* Flash overlay */}
        {showFlash && (
          <div className="absolute inset-0 bg-white capture-flash z-50" />
        )}

        {/* Camera error fallback */}
        {cameraError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gatwick-dark p-8 z-10">
            <div className="text-center">
              <span className="text-5xl block mb-4">📷</span>
              <p className="text-white text-sm mb-4">{cameraError}</p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={startCamera}
                  className="bg-gatwick-blue text-white px-6 py-3 rounded-full text-sm font-medium"
                >
                  Try Again
                </button>
                <button
                  onClick={() => router.push("/")}
                  className="bg-white/10 text-white px-6 py-3 rounded-full text-sm font-medium"
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Viewfinder overlay */}
        {step !== "result" && cameraReady && (
          <div className="absolute inset-0 flex items-center justify-center">
            {step === "ticket" && (
              <div className="border-2 border-white/50 rounded-2xl w-72 h-44 flex items-center justify-center">
                <p className="text-white/70 text-sm font-medium text-center px-4">
                  Point camera at your
                  <br />
                  boarding pass / ticket
                </p>
              </div>
            )}
            {step === "capture" && (
              <div className="border-2 border-gatwick-blue/70 rounded-full w-64 h-64 flex items-center justify-center">
                <p className="text-white/70 text-sm font-medium text-center px-4">
                  Point at the aircraft
                  <br />& tap capture
                </p>
              </div>
            )}
          </div>
        )}

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 safe-top bg-gradient-to-b from-black/60 to-transparent p-4 pt-12 flex items-center justify-between">
          <button
            onClick={() => {
              stopCamera();
              router.back();
            }}
            className="text-white font-medium text-sm bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full"
          >
            ✕ Close
          </button>
          <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
            <span className="text-white text-xs font-medium">
              {step === "ticket"
                ? "Step 1: Scan Ticket"
                : step === "capture"
                ? "Step 2: Capture Plane"
                : "Captured!"}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      {step === "ticket" && (
        <div className="bg-gatwick-dark p-6 safe-bottom">
          <div className="text-center mb-4">
            <p className="text-white font-bold text-lg">Scan Your Ticket</p>
            <p className="text-white/60 text-xs mt-1">
              Show your boarding pass to verify your flight
            </p>
          </div>
          <button
            onClick={handleTicketScan}
            disabled={!cameraReady || scanning}
            className="w-full bg-gatwick-blue text-white py-4 rounded-2xl font-bold text-base disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {scanning ? (
              <>
                <span className="animate-spin">⏳</span>
                Validating ticket...
              </>
            ) : (
              <>📋 Scan Ticket</>
            )}
          </button>
        </div>
      )}

      {step === "capture" && (
        <div className="bg-gatwick-dark p-6 safe-bottom">
          <div className="text-center mb-4">
            <p className="text-green-400 font-bold text-sm">
              ✅ Ticket validated!
            </p>
            <p className="text-white/60 text-xs mt-1">
              Point your camera at a plane and capture it
            </p>
          </div>
          <div className="flex justify-center">
            <button
              onClick={handleCapture}
              disabled={!cameraReady}
              className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-95 transition-transform disabled:opacity-50"
            >
              <div className="w-16 h-16 rounded-full bg-gatwick-red" />
            </button>
          </div>
        </div>
      )}

      {step === "result" && capturedCard && (
        <div className="bg-gatwick-dark p-6 safe-bottom">
          <div className="text-center mb-4">
            <p className="text-2xl mb-2">
              {capturedCard.rarity === "shiny"
                ? "🌟"
                : capturedCard.rarity === "rare"
                ? "💎"
                : "✈️"}
            </p>
            <p className="text-white font-bold text-xl">
              {capturedCard.airline.name}
            </p>
            <p className="text-white/70 text-sm">{capturedCard.planeType}</p>
            <p className="text-white/50 text-xs mt-1">
              {capturedCard.flightNumber}
            </p>

            <div className="flex items-center justify-center gap-2 mt-3">
              <span
                className="px-3 py-1 rounded-full text-xs font-bold text-white"
                style={{
                  backgroundColor: RARITY_COLORS[capturedCard.rarity],
                }}
              >
                {RARITY_LABELS[capturedCard.rarity]}
              </span>
              <span className="text-gatwick-gold font-bold text-sm">
                +{pointsEarned} pts
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleCaptureAnother}
              className="flex-1 bg-white/10 text-white py-3 rounded-2xl font-medium text-sm"
            >
              Capture Another
            </button>
            <button
              onClick={handleDone}
              className="flex-1 bg-gatwick-blue text-white py-3 rounded-2xl font-bold text-sm"
            >
              View Collection
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
