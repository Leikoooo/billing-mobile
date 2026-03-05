import React, { useState } from 'react';
import { Button, Card, message, Typography, Upload } from 'antd';
import { InboxOutlined } from '@ant-design/icons';
import { importCdr, importSubscribers, importTariffs } from '../api/billingApi';

const { Title } = Typography;
const { Dragger } = Upload;

interface FileUploadCardProps {
    title: string;
    description: string;
    accept: string;
    onUpload: (file: File) => Promise<void>;
}

const FileUploadCard: React.FC<FileUploadCardProps> = ({ title, description, accept, onUpload }) => {
    const [loading, setLoading] = useState(false);

    const handleUpload = async (file: File) => {
        setLoading(true);
        try {
            await onUpload(file);
            message.success(`${title}: успешно загружено`);
        } catch (e: any) {
            message.error(`${title}: ошибка — ${e?.response?.data?.messageUser || e?.message || 'неизвестная ошибка'}`);
        } finally {
            setLoading(false);
        }
        return false;
    };

    return (
        <Card title={title} style={{ marginBottom: 24 }}>
            <Dragger
                accept={accept}
                beforeUpload={handleUpload}
                showUploadList={false}
                disabled={loading}
            >
                <p className="ant-upload-drag-icon">
                    <InboxOutlined />
                </p>
                <p className="ant-upload-text">{description}</p>
                <p className="ant-upload-hint">Нажмите или перетащите файл в эту область</p>
            </Dragger>
            {loading && <Button loading style={{ marginTop: 8 }}>Загрузка...</Button>}
        </Card>
    );
};

const ImportPage: React.FC = () => {
    return (
        <div>
            <Title level={2}>Импорт файлов</Title>
            <FileUploadCard
                title="CDR-файл"
                description="Файл с записями звонков (формат |)"
                accept=".cdr,.txt,.csv"
                onUpload={(file) => importCdr(file).then()}
            />
            <FileUploadCard
                title="Тарифы"
                description="Файл с тарифной информацией (CSV, разделитель ;)"
                accept=".csv"
                onUpload={(file) => importTariffs(file).then()}
            />
            <FileUploadCard
                title="Абонентская база"
                description="Файл с данными абонентов (CSV, разделитель ;)"
                accept=".csv"
                onUpload={(file) => importSubscribers(file).then()}
            />
        </div>
    );
};

export default ImportPage;

