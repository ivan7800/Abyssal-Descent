export class AbyssAudio {
    ctx = null;
    master = null;
    drone = null;
    droneGain = null;
    ambientVoices = [];
    transientVoices = new Set();
    sfxMaster = null;
    ambienceMaster = null;
    sfxVolume = .85;
    ambienceVolume = .7;
    enabled = true;
    ensure() {
        if (typeof window === 'undefined' || !this.enabled)
            return null;
        try {
            const AudioContextCtor = window.AudioContext ?? window.webkitAudioContext;
            if (!AudioContextCtor)
                return null;
            if (!this.ctx) {
                this.ctx = new AudioContextCtor();
                this.master = this.ctx.createGain();
                this.master.gain.value = .17;
                this.sfxMaster = this.ctx.createGain();
                this.ambienceMaster = this.ctx.createGain();
                this.sfxMaster.gain.value = this.sfxVolume;
                this.ambienceMaster.gain.value = this.ambienceVolume;
                this.sfxMaster.connect(this.master);
                this.ambienceMaster.connect(this.master);
                this.master.connect(this.ctx.destination);
            }
            if (this.ctx.state === 'suspended')
                void this.ctx.resume().catch(() => undefined);
            return this.ctx;
        }
        catch {
            this.ctx = null;
            this.master = null;
            this.stopDrone();
            return null;
        }
    }
    setVolumes(sfx, ambience) {
        this.sfxVolume = Math.max(0, Math.min(1, Number(sfx) || 0));
        this.ambienceVolume = Math.max(0, Math.min(1, Number(ambience) || 0));
        if (this.sfxMaster)
            this.sfxMaster.gain.value = this.sfxVolume;
        if (this.ambienceMaster)
            this.ambienceMaster.gain.value = this.ambienceVolume;
    }
    setEnabled(enabled) {
        this.enabled = enabled;
        if (this.master) this.master.gain.value = enabled ? .17 : 0;
        if (!enabled) {
            this.stopDrone();
            this.stopTransients();
        }
    }
    startDrone(floor) {
        const ctx = this.ensure();
        if (!ctx || !this.master)
            return;
        this.stopDrone();
    const notes = [[43,65,87],[41,61.5,82],[38,57,80.6],[31,46.5,65.7]][Math.max(0,Math.min(3,floor-1))]
    for(let i=0;i<notes.length;i++){
      const osc=ctx.createOscillator(),gain=ctx.createGain()
      osc.type=i===0?'sine':i===1?'triangle':'sine'
      osc.frequency.value=notes[i]
      gain.gain.value=i===0?.022:i===1?.012:.007
      osc.connect(gain);gain.connect(this.ambienceMaster??this.master);osc.start()
      this.ambientVoices.push({osc,gain})
    }

    }
    stopDrone() {
    for(const {osc,gain} of this.ambientVoices){try{osc.stop();osc.disconnect();gain.disconnect()}catch{/* already stopped */}}
    this.ambientVoices=[]

        try {
            this.drone?.stop();
        }
        catch { /* already stopped */ }
        try {
            this.drone?.disconnect();
            this.droneGain?.disconnect();
        }
        catch { /* already disconnected */ }
        this.drone = null;
        this.droneGain = null;
    }
    trackTransient(osc, nodes) {
        const voice = { osc, nodes };
        this.transientVoices.add(voice);
        osc.onended = () => this.releaseTransient(voice);
    }
    releaseTransient(voice) {
        if (!this.transientVoices.delete(voice)) return;
        voice.osc.onended = null;
        for (const node of [voice.osc, ...voice.nodes]) {
            try { node.disconnect(); } catch { /* already disconnected */ }
        }
    }
    stopTransients() {
        for (const voice of [...this.transientVoices]) {
            try { voice.osc.stop(); } catch { /* already ended */ }
            this.releaseTransient(voice);
        }
    }
    dispose() {
        this.stopDrone();
        this.stopTransients();
        const ctx = this.ctx;
        this.ctx = this.master = this.sfxMaster = this.ambienceMaster = null;
        if (ctx && ctx.state !== 'closed') void ctx.close().catch(() => undefined);
    }
    cue(cue, intensity = 1) {
        const ctx = this.ensure();
        if (!ctx || !this.master)
            return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const noiseLike = cue === 'hurt' || cue === 'sanity';
        osc.type = noiseLike ? 'sawtooth' : cue === 'boss' ? 'square' : 'sine';
        const spec = {
            step: [92, .035, .025], turn: [75, .025, .018], pickup: [420, .12, .06], interact: [260, .14, .05],
            attack: [150, .08, .09], critical: [620, .17, .11], hurt: [68, .12, .12], sanity: [47, .26, .08],
            boss: [55, .52, .13], victory: [330, .42, .09], rest: [220, .38, .05], secret: [510, .32, .08],
        };
        if (!Object.hasOwn(spec, cue)) return;
        const [freq, duration, volume] = spec[cue];
        intensity = Math.max(.01, Math.min(2, Number(intensity) || 1));
        osc.frequency.setValueAtTime(freq, now);
        if (cue === 'critical' || cue === 'victory' || cue === 'secret')
            osc.frequency.exponentialRampToValueAtTime(freq * 1.7, now + duration);
        if (cue === 'hurt' || cue === 'sanity')
            osc.frequency.exponentialRampToValueAtTime(Math.max(20, freq * .45), now + duration);
        gain.gain.setValueAtTime(volume * intensity, now);
        gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
        osc.connect(gain);
        gain.connect(this.sfxMaster ?? this.master);
        this.trackTransient(osc, [gain]);
        try { osc.start(now); osc.stop(now + duration + .02); }
        catch { this.stopTransients(); }
    }
}
