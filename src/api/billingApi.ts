import axios from 'axios';
import { BillingProcessResponseDto, CdrDetailDto, ResultDto, SubscriberSummaryDto } from '../types/api';

const api = axios.create({
    baseURL: 'http://localhost:8080/billing-api',
});

export const importTariffs = (file: File): Promise<ResultDto> => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<ResultDto>('/api/import/tariffs', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data);
};

export const importSubscribers = (file: File): Promise<ResultDto> => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<ResultDto>('/api/import/subscribers', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data);
};

export const importCdr = (file: File): Promise<ResultDto> => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<ResultDto>('/api/import/cdr', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data);
};

export const processBilling = (): Promise<ResultDto> =>
    api.post<ResultDto>('/api/billing/process').then(r => r.data);

export const getBillingProgress = (): Promise<BillingProcessResponseDto> =>
    api.get<BillingProcessResponseDto>('/api/billing/progress').then(r => r.data);

export const getSummary = (): Promise<SubscriberSummaryDto[]> =>
    api.get<SubscriberSummaryDto[]>('/api/results/summary').then(r => r.data);

export const getDetails = (phoneNumber: string): Promise<CdrDetailDto[]> =>
    api.get<CdrDetailDto[]>(`/api/results/details/${phoneNumber}`).then(r => r.data);

export const getCdrDetail = (cdrId: string): Promise<CdrDetailDto> =>
    api.get<CdrDetailDto>(`/api/results/detail/${cdrId}`).then(r => r.data);

