export interface ResultDto {
    code: string;
    messageUser: string;
}

export interface SubscriberSummaryDto {
    phoneNumber: string;
    clientName: string;
    totalAmount: number;
}

export interface CdrDetailDto {
    cdrId: string;
    startTime: string;
    calledParty: string;
    calculatedMinutes: number;
    cost: number;
    tariffDestination?: string;
    tariffId?: string;
}

export interface BillingProcessResponseDto {
    processedCount: number;
    total: number;
    percent: number;
    running: boolean;
}
