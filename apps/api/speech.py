"""In-memory analysis of 16 kHz signed little-endian mono PCM."""
from importlib.metadata import version
from threading import BoundedSemaphore

import numpy as np
from pocketsphinx import Decoder

RATE = 16000
LIMIT = RATE * 2 * 15
capacity = BoundedSemaphore(1)


def pitch(frame):
    # Estimate periodicity over 60 ms. Skip weakly periodic segments.
    x = frame - frame.mean()
    corr = np.correlate(x, x, "full")[len(x)-1:]
    if corr[0] < 1e-7:
        return None
    peaks = np.flatnonzero((corr[1:-1] > corr[:-2]) & (corr[1:-1] >= corr[2:])) + 1
    peaks = peaks[(peaks >= 32) & (peaks <= 246)]
    if not len(peaks):
        return None
    lag = peaks[np.argmax(corr[peaks])]
    return round(RATE / lag, 1) if corr[lag] / corr[0] >= .52 else None


def acoustics(raw):
    x = np.frombuffer(raw, dtype="<i2").astype(float) / 32768
    clipped = float(np.mean(abs(x) >= .999))
    x -= x.mean()
    frames = x[:len(x)//320*320].reshape(-1, 320)
    rms = np.sqrt(np.mean(frames**2, axis=1))
    floor, top = np.percentile(rms, [10, 95])
    threshold = max(.008, min(floor * 3, top * .35))
    active = np.flatnonzero(rms > threshold)
    warnings = []
    if clipped > .001:
        warnings.append("Possible clipping. Try moving farther from the microphone.")
    if top < .015:
        warnings.append("Very quiet sample.")
    elif floor > top * .35:
        warnings.append("Little change in level. Steady noise or sustained voice may affect timing.")
    gaps = [{"start": (int(a)+1)/50, "end": int(b)/50}
            for a, b in zip(active, active[1:]) if b-a-1 >= 15]
    track = []
    for i in active:
        if i % 2 or i+3 > len(frames):
            continue
        hz = pitch(frames[i:i+3].ravel())
        if hz:
            track.append({"time": int(i)/50, "hz": hz})
    span = (int(active[-1]-active[0])+1)/50 if len(active) else 0
    return {
        "duration": round(len(x)/RATE, 3), "span": span,
        "articulation_seconds": round(span-sum(g["end"]-g["start"] for g in gaps), 3),
        "gaps": gaps, "pitch": track,
        "median_hz": round(float(np.median([p["hz"] for p in track])), 1) if track else None,
        "warnings": warnings, "activity": bool(len(active) >= 8),
        "level_dbfs": round(float(20*np.log10(max(np.sqrt(np.mean(x*x)), 1e-6))), 1),
        "version": "energy-autocorrelation/1", "sample_rate": RATE,
    }


def recognize(raw):
    decoder = Decoder(loglevel="FATAL")

    def decode():
        decoder.start_utt()
        decoder.process_raw(raw, full_utt=True)
        decoder.end_utt()

    decode()
    hyp = decoder.hyp()
    if not hyp or not hyp.hypstr.strip():
        return None
    result = {"transcript": hyp.hypstr, "score": float(hyp.prob), "words": [], "phones": []}
    result["words"] = [
        {"word": s.word, "start": s.start_frame/100, "end": (s.end_frame+1)/100}
        for s in decoder.seg() if not s.word.startswith(("<", "["))
    ]
    try:
        decoder.set_align_text(hyp.hypstr)
        decode()
        decoder.set_alignment()
        decode()
        result["phones"] = [
            {"phone": p.name, "start": p.start/100, "end": (p.start+p.duration)/100}
            for word in decoder.get_alignment() for p in word if p.name != "SIL"
        ]
    except (RuntimeError, ValueError, TypeError):
        # Word recognition can succeed even when phone alignment fails.
        pass
    return result


def analyze(raw):
    features = acoustics(raw)
    draft = None
    if features["activity"]:
        try:
            draft = recognize(raw)
        except (RuntimeError, ValueError, OSError):
            features["warnings"].append("Recognition unavailable. Type your message instead.")
    return {"input": {"mode": "speech", "bytes": len(raw)}, "acoustics": features,
            "recognition": draft, "status": "uncertain" if draft else "unavailable",
            "provider": f"PocketSphinx {version('pocketsphinx')} / bundled en-US",
            "uncertainty": "Review the guess. Timing and phone labels depend on the model."}
