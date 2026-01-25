import { useState } from "react";

import type { CompressionMode } from "@/features/pdf/types";

type Status = 'idle' | 'compressing' | 'success' | 'error';

export function useCompressPdf() {
    const [file, setFile] = useState<File | null>(null);
    const [mode, setMode] = useState<CompressionMode>('balanced');
    const [status, setStatus] = useState<Status>('idle');
    const [resultUrl, setResultUrl] = useState<string | null>(null);

    async function compress() {
        if (!file) return;

        setStatus('compressing');


        const formData = new FormData();
        formData.append('file', file);
        formData.append('mode', mode);

        const response = await fetch('/api/pdf/compress', {
            method: "POST",
            body: formData
        })

        if (!response.ok) {
            setStatus('error');
            return;
        }

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);


        setResultUrl(url)
        setStatus('success');

    }

    function download() {
        if (!resultUrl) return;

        const a = document.createElement('a');
        a.href = resultUrl;
        a.download = 'compressed.pdf';
        a.click();
    }

    function reset() {
        if (resultUrl) {
            URL.revokeObjectURL(resultUrl);
        }
        setFile(null);
        setResultUrl(null);
        setStatus('idle');
    }

    return {
        file,
        setFile,
        mode,
        setMode,
        status,
        compress,
        download,
        reset,
        resultUrl,
    }
}

