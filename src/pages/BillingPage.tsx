import React, { useState } from 'react';
import { Alert, Button, Card, Progress, Space, Statistic, Typography } from 'antd';
import { PlayCircleOutlined } from '@ant-design/icons';
import { processBilling } from '../api/billingApi';
import { useBillingProgress } from '../hooks/useBillingProgress';

const { Title } = Typography;

const BillingPage: React.FC = () => {
    const [starting, setStarting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { progress, startPolling } = useBillingProgress();

    const handleStart = async () => {
        setStarting(true);
        setError(null);
        try {
            await processBilling();
            startPolling();
        } catch (e: any) {
            setError(e?.response?.data?.messageUser || e?.message || 'Ошибка запуска тарификации');
        } finally {
            setStarting(false);
        }
    };

    const isRunning = progress.running;
    const isFinished = !isRunning && progress.total > 0 && progress.percent === 100;

    return (
        <div>
            <Title level={2}>Тарификация</Title>
            <Card style={{ maxWidth: 600 }}>
                <Space direction="vertical" style={{ width: '100%' }} size="large">
                    <Button
                        type="primary"
                        size="large"
                        icon={<PlayCircleOutlined />}
                        loading={starting || isRunning}
                        onClick={handleStart}
                        disabled={isRunning}
                    >
                        {isRunning ? 'Выполняется...' : 'Запустить тарификацию'}
                    </Button>

                    {(isRunning || progress.total > 0) && (
                        <>
                            <Progress
                                percent={progress.percent}
                                status={isFinished ? 'success' : isRunning ? 'active' : 'normal'}
                            />
                            <Space size="large">
                                <Statistic title="Обработано" value={progress.processedCount} />
                                <Statistic title="Всего" value={progress.total} />
                                <Statistic title="Прогресс" value={`${progress.percent}%`} />
                            </Space>
                        </>
                    )}

                    {isFinished && (
                        <Alert
                            type="success"
                            message="Тарификация завершена"
                            description={`Обработано ${progress.processedCount} из ${progress.total} записей`}
                            showIcon
                        />
                    )}

                    {error && <Alert type="error" message={error} showIcon />}
                </Space>
            </Card>
        </div>
    );
};

export default BillingPage;

