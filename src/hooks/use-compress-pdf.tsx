import { useState } from "react";

import type { CompressionMode } from "@/features/pdf/types";
import { getFilenameFromHeader } from "@/utils/compressName";

type Status = 'idle' | 'compressing' | 'success' | 'error';

export function useCompressPdf() {
    const [file, setFile] = useState<File | null>(null);
    const [mode, setMode] = useState<CompressionMode>('balanced');
    const [status, setStatus] = useState<Status>('idle');
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const [progress, setProgress] = useState(0);
    const [resultFileName, setResultFileName] = useState<string | null>(null);


    async function compress() {
        if (!file) return;

        setStatus('compressing');
        setProgress(0);
        setResultUrl(null)

        const formData = new FormData();
        formData.append('file', file);
        formData.append('mode', mode);

        const response = await fetch('/api/pdf/compress', {
            method: "POST",
            body: formData
        })

        if (!response.ok || !response.body) {
            setStatus('error');
            return;
        }

        const total = Number(response.headers.get('Content-Length')) || 0;
        const reader = response.body.getReader();

        let received = 0;
        const chunks: ArrayBuffer[] = [];

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            chunks.push(value.buffer);
            received += value.byteLength;

            if (total) {
                setProgress(Math.round((received / total) * 100))
            }
        }

        const blob = new Blob(chunks, { type: 'application/pdf' })
        const url = URL.createObjectURL(blob);

        const filename =
            getFilenameFromHeader(response) ??
            `${file.name.replace(/\.pdf$/i, '')}.compressed.pdf`;

        setResultUrl(url);
        setResultFileName(filename);
        setStatus('success');

    }

    function download() {
        if (!resultUrl) return;

        const a = document.createElement('a');
        a.href = resultUrl;
        a.download = resultFileName ?? 'compressed.pdf';
        a.click();
    }

    function reset() {
        if (resultUrl) {
            URL.revokeObjectURL(resultUrl);
        }
        setFile(null);
        setResultUrl(null);
        setProgress(0);
        setResultFileName(null);
        setStatus('idle');
    }

    return {
        file,
        mode,
        resultUrl,
        status,
        progress,
        setMode,
        setFile,
        compress,
        download,
        reset,
    }
}

