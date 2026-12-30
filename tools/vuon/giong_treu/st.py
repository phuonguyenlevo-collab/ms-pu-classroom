import sherpa_onnx as so,numpy as np,subprocess,parselmouth as pm
D='/tmp/st/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/';A='/tmp/vi/sherpa-onnx-zipformer-vi-int8-2025-04-20/'
T=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(num_threads=4,supertonic=so.OfflineTtsSupertonicModelConfig(D+'duration_predictor.int8.onnx',D+'text_encoder.int8.onnx',D+'vector_estimator.int8.onnx',D+'vocoder.int8.onnx',D+'tts.json',D+'unicode_indexer.bin',D+'voice.bin'))))
R=so.OfflineRecognizer.from_transducer(encoder=A+'encoder-epoch-12-avg-8.int8.onnx',decoder=A+'decoder-epoch-12-avg-8.onnx',joiner=A+'joiner-epoch-12-avg-8.int8.onnx',tokens=A+'tokens.txt')
def gen(s,sid,sp=1.0,lang='vi',steps=12):
    c=so.GenerationConfig();c.sid=sid;c.speed=sp;c.num_steps=steps;c.extra={'lang':lang};g=T.generate(s,c);return np.array(g.samples,'float32'),g.sample_rate
def asr(x,sr):
    q=R.create_stream();q.accept_waveform(sr,np.r_[x,np.zeros(sr//2,'float32')]);R.decode_stream(q);return q.result.text.lower()
def f0(x,sr):
    p=pm.Sound(x.astype(float),sr).to_pitch(pitch_floor=70,pitch_ceiling=700).selected_array['frequency'];p=p[p>0]
    return (int(np.median(p)),round(12*np.log2(np.percentile(p,95)/np.percentile(p,5)),1)) if len(p) else 0
if __name__=='__main__':
    print(T.num_speakers)
    for sid in range(T.num_speakers):
        for s in ["Lêu lêu, sai rồi nha! Há há há!","<laugh> Đố bạn chọn đúng đó!"]:
            x,sr=gen(s,sid);print(sid,round(len(x)/sr,2),f0(x,sr),asr(x,sr))
