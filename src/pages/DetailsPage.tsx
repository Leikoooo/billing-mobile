import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Space, Table, Tag, Typography } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { ColumnsType } from 'antd/es/table';
import { getDetails } from '../api/billingApi';
import { CdrDetailDto } from '../types/api';
import CdrDetailModal from '../components/CdrDetailModal';

const { Title } = Typography;

const DetailsPage: React.FC = () => {
    const { phoneNumber } = useParams<{ phoneNumber: string }>();
    const navigate = useNavigate();
    const [data, setData] = useState<CdrDetailDto[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedCdrId, setSelectedCdrId] = useState<string | null>(null);

    useEffect(() => {
        if (!phoneNumber) return;
        setLoading(true);
        getDetails(phoneNumber)
            .then(setData)
            .finally(() => setLoading(false));
    }, [phoneNumber]);

    const columns: ColumnsType<CdrDetailDto> = [
        {
            title: 'Дата и время',
            dataIndex: 'startTime',
            key: 'startTime',
            render: (v: string) => new Date(v).toLocaleString('ru-RU'),
            sorter: (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
        },
        {
            title: 'Набранный номер',
            dataIndex: 'calledParty',
            key: 'calledParty',
        },
        {
            title: 'Мин.',
            dataIndex: 'calculatedMinutes',
            key: 'calculatedMinutes',
            width: 80,
            sorter: (a, b) => a.calculatedMinutes - b.calculatedMinutes,
        },
        {
            title: 'Стоимость',
            dataIndex: 'cost',
            key: 'cost',
            render: (v: number) => <Tag color="green">{v.toFixed(2)} ₽</Tag>,
            sorter: (a, b) => a.cost - b.cost,
        },
        {
            title: 'Тарифное направление',
            dataIndex: 'tariffDestination',
            key: 'tariffDestination',
            render: (v?: string) => v || '—',
        },
        {
            title: '',
            key: 'action',
            width: 100,
            render: (_, record) => (
                <Button
                    size="small"
                    onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCdrId(record.cdrId);
                    }}
                >
                    Подробнее
                </Button>
            ),
        },
    ];

    return (
        <div>
            <Space style={{ marginBottom: 16 }}>
                <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/summary')}>
                    Назад
                </Button>
                <Title level={2} style={{ margin: 0 }}>
                    Детализация: {phoneNumber}
                </Title>
            </Space>
            <Table
                rowKey="cdrId"
                columns={columns}
                dataSource={data}
                loading={loading}
                pagination={{ pageSize: 20 }}
                onRow={(record) => ({
                    style: { cursor: 'pointer' },
                    onClick: () => setSelectedCdrId(record.cdrId),
                })}
            />
            <CdrDetailModal cdrId={selectedCdrId} onClose={() => setSelectedCdrId(null)} />
        </div>
    );
};

export default DetailsPage;

