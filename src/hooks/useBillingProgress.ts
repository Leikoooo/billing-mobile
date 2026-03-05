import { useCallback, useEffect, useRef, useState } from 'react';
import { getBillingProgress } from '../api/billingApi';
import { BillingProcessResponseDto } from '../types/api';

const DEFAULT_PROGRESS: BillingProcessResponseDto = {
    processedCount: 0,
    total: 0,
    percent: 0,
    running: false,
};

export const useBillingProgress = () => {
    const [progress, setProgress] = useState<BillingProcessResponseDto>(DEFAULT_PROGRESS);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const stopPolling = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    const startPolling = useCallback(() => {
        stopPolling();
        intervalRef.current = setInterval(async () => {
            try {
                const data = await getBillingProgress();
                setProgress(data);
                if (!data.running) {
                    stopPolling();
                }
            } catch (e) {
                stopPolling();
            }
        }, 1000);
    }, [stopPolling]);

    useEffect(() => {
        return () => stopPolling();
    }, [stopPolling]);

    return { progress, startPolling, stopPolling };
};

