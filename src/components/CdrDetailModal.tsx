import React, { useEffect, useState } from 'react';
import { Descriptions, Modal, Spin, Tag, Typography } from 'antd';
import { getCdrDetail } from '../api/billingApi';
import { CdrDetailDto } from '../types/api';

interface CdrDetailModalProps {
    cdrId: string | null;
    onClose: () => void;
}

const CdrDetailModal: React.FC<CdrDetailModalProps> = ({ cdrId, onClose }) => {
    const [detail, setDetail] = useState<CdrDetailDto | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!cdrId) {
            setDetail(null);
            return;
        }
        setLoading(true);
        getCdrDetail(cdrId)
            .then(setDetail)
            .finally(() => setLoading(false));
    }, [cdrId]);

    return (
        <Modal
            open={!!cdrId}
            title="Детализация звонка"
            onCancel={onClose}
            footer={null}
            width={600}
        >
            {loading && <div style={{ textAlign: 'center', padding: 32 }}><Spin size="large" /></div>}
            {!loading && detail && (
                <Descriptions bordered column={1} size="small">
                    <Descriptions.Item label="ID CDR">
                        <Typography.Text code>{detail.cdrId}</Typography.Text>
                    </Descriptions.Item>
                    <Descriptions.Item label="Дата и время">
                        {new Date(detail.startTime).toLocaleString('ru-RU')}
                    </Descriptions.Item>
                    <Descriptions.Item label="Набранный номер">{detail.calledParty}</Descriptions.Item>
                    <Descriptions.Item label="Биллинговые минуты">{detail.calculatedMinutes} мин</Descriptions.Item>
                    <Descriptions.Item label="Стоимость">
                        <Tag color="green">{detail.cost.toFixed(2)} ₽</Tag>
                    </Descriptions.Item>
                    {detail.tariffDestination && (
                        <Descriptions.Item label="Тарифное направление">{detail.tariffDestination}</Descriptions.Item>
                    )}
                    {detail.tariffId && (
                        <Descriptions.Item label="ID тарифа">
                            <Typography.Text code>{detail.tariffId}</Typography.Text>
                        </Descriptions.Item>
                    )}
                </Descriptions>
            )}
        </Modal>
    );
};

export default CdrDetailModal;

