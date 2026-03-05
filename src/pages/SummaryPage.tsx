import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Table, Tag, Typography } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { EyeOutlined, ReloadOutlined } from '@ant-design/icons';
import { getSummary } from '../api/billingApi';
import { SubscriberSummaryDto } from '../types/api';

const { Title } = Typography;

const SummaryPage: React.FC = () => {
    const navigate = useNavigate();
    const [data, setData] = useState<SubscriberSummaryDto[]>([]);
    const [loading, setLoading] = useState(false);

    const load = () => {
        setLoading(true);
        getSummary()
            .then(setData)
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, []);

    const columns: ColumnsType<SubscriberSummaryDto> = [
        {
            title: 'Номер абонента',
            dataIndex: 'phoneNumber',
            key: 'phoneNumber',
        },
        {
            title: 'ФИО',
            dataIndex: 'clientName',
            key: 'clientName',
        },
        {
            title: 'Сумма начислений',
            dataIndex: 'totalAmount',
            key: 'totalAmount',
            render: (v: number) => <Tag color="blue">{v.toFixed(2)} ₽</Tag>,
            sorter: (a, b) => a.totalAmount - b.totalAmount,
        },
        {
            title: '',
            key: 'action',
            width: 120,
            render: (_, record) => (
                <Button
                    icon={<EyeOutlined />}
                    size="small"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/summary/${record.phoneNumber}`);
                    }}
                >
                    Детали
                </Button>
            ),
        },
    ];

    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <Title level={2} style={{ margin: 0 }}>Итоги тарификации</Title>
                <Button icon={<ReloadOutlined />} onClick={load}>Обновить</Button>
            </div>
            <Table
                rowKey="phoneNumber"
                columns={columns}
                dataSource={data}
                loading={loading}
                pagination={{ pageSize: 20 }}
                onRow={(record) => ({
                    style: { cursor: 'pointer' },
                    onClick: () => navigate(`/summary/${record.phoneNumber}`),
                })}
            />
        </div>
    );
};

export default SummaryPage;

