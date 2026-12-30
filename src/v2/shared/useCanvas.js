import { useEffect, useRef } from 'react';

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

// Runs setup(canvas) -> draw(seconds, pointer) while the canvas is on screen.
// With reduced motion it draws only when the size changes.
export const useCanvas = (setup) => {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        const draw = setup(canvas);
        if (!draw) return undefined;

        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const pointer = { x: 0, y: 0 };
        const target = { x: 0, y: 0 };
        let frame = 0;
        let visible = false;

        const paint = (now) => {
            pointer.x += (target.x - pointer.x) * 0.05;
            pointer.y += (target.y - pointer.y) * 0.05;
            draw(now / 1000, pointer);
        };
        const loop = (now) => {
            paint(now);
            frame = requestAnimationFrame(loop);
        };
        const move = (event) => {
            target.x = (event.clientX / window.innerWidth) * 2 - 1;
            target.y = (event.clientY / window.innerHeight) * 2 - 1;
        };
        const resize = new ResizeObserver(() => {
            const scale = Math.min(window.devicePixelRatio || 1, 1.5);
            canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
            canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
            paint(calm ? 0 : performance.now());
        });
        const watch = new IntersectionObserver(([entry]) => {
            if (calm || entry.isIntersecting === visible) return;
            visible = entry.isIntersecting;
            cancelAnimationFrame(frame);
            if (visible) frame = requestAnimationFrame(loop);
        });

        resize.observe(canvas);
        watch.observe(canvas);
        if (!calm) window.addEventListener('pointermove', move, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            watch.disconnect();
            window.removeEventListener('pointermove', move);
        };
    }, [setup]);

    return ref;
};

// Full-canvas fragment shader. Returns null without WebGL, leaving the CSS background.
export const shader = (canvas, fragment, texture) => {
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]]) {
        const part = gl.createShader(type);
        gl.shaderSource(part, source);
        gl.compileShader(part);
        gl.attachShader(program, part);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error('Shader failed', gl.getAttachedShaders(program).map((part) => gl.getShaderInfoLog(part)).join('\n'));
        return null;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    if (texture) {
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, texture.size, texture.size, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, texture.data);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    const at = (name) => gl.getUniformLocation(program, name);
    const [size, time, mouse] = [at('uSize'), at('uTime'), at('uMouse')];
    return (seconds, pointer) => {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(size, canvas.width, canvas.height);
        gl.uniform1f(time, seconds);
        gl.uniform2f(mouse, pointer.x, pointer.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
};
